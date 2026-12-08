import me.lucko.spark.proto.SparkProtos.WindowStatistics;
import me.lucko.spark.proto.SparkSamplerProtos.SamplerData;
import me.lucko.spark.proto.SparkSamplerProtos.StackTraceNode;
import me.lucko.spark.proto.SparkSamplerProtos.ThreadNode;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.*;
import java.util.zip.GZIPInputStream;

/**
 * Decodes a Spark `.sparkprofile` (gzipped or raw SamplerData protobuf) and prints a concise JSON
 * breakdown of thread times, self/inclusive mod times, and top call frames.
 */
public final class SparkProfileDump {
    private static byte[] readProfileBytes(Path path) throws IOException {
        byte[] raw = Files.readAllBytes(path);
        // Check GZIP magic bytes 0x1f 0x8b
        if (raw.length >= 2 && (raw[0] & 0xFF) == 0x1F && (raw[1] & 0xFF) == 0x8B) {
            try (InputStream gis = new GZIPInputStream(Files.newInputStream(path));
                 ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] buf = new byte[8192];
                int n;
                while ((n = gis.read(buf)) >= 0) {
                    out.write(buf, 0, n);
                }
                return out.toByteArray();
            }
        }
        return raw;
    }

    private static double sumTimes(List<Double> times) {
        double s = 0.0;
        for (double t : times) s += t;
        return s;
    }

    private static List<StackTraceNode> resolveChildren(ThreadNode tn, List<Integer> refs) {
        if (refs == null || refs.isEmpty()) return Collections.emptyList();
        List<StackTraceNode> out = new ArrayList<>(refs.size());
        int poolSize = tn.getChildrenCount();
        for (int idx : refs) {
            if (idx >= 0 && idx < poolSize) out.add(tn.getChildren(idx));
        }
        return out;
    }

    private static void walk(
            ThreadNode tn,
            StackTraceNode node,
            Map<String, String> classSources,
            Map<String, Double> selfClassMs,
            Map<String, Double> inclClassMs,
            Map<String, Double> selfModMs,
            Map<String, Double> inclModMs,
            Set<String> modsOnBranch
    ) {
        double total = sumTimes(node.getTimesList());
        if (total <= 0.0) return;
        List<StackTraceNode> children = resolveChildren(tn, node.getChildrenRefsList());
        double childSum = 0.0;
        for (StackTraceNode c : children) {
            childSum += sumTimes(c.getTimesList());
        }
        double self = Math.max(0.0, total - childSum);

        String cls = node.getClassName();
        String method = node.getMethodName();
        String key = cls + "." + method;
        String src = classSources.getOrDefault(cls, "");

        selfClassMs.merge(key + "|" + src, self, Double::sum);
        if (modsOnBranch.add(cls + "::inc")) {
            inclClassMs.merge(key + "|" + src, total, Double::sum);
        }
        if (!src.isEmpty()) {
            selfModMs.merge(src, self, Double::sum);
            if (modsOnBranch.add("MOD::" + src)) {
                inclModMs.merge(src, total, Double::sum);
            }
        }

        for (int i = 0; i < children.size(); i++) {
            StackTraceNode ch = children.get(i);
            walk(tn, ch, classSources, selfClassMs, inclClassMs, selfModMs, inclModMs, new HashSet<>(modsOnBranch));
        }
    }

    private static String esc(String s) {
        return s.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    public static void main(String[] args) throws Exception {
        if (args.length < 1) {
            System.err.println("Usage: SparkProfileDump <file.sparkprofile>");
            System.exit(2);
        }
        Path p = Path.of(args[0]);
        SamplerData data = SamplerData.parseFrom(readProfileBytes(p));
        Map<String, String> classSources = data.getClassSourcesMap();
        var meta = data.getMetadata();

        StringBuilder sb = new StringBuilder();
        sb.append("{\n");
        sb.append("  \"start_time\": ").append(meta.getStartTime()).append(",\n");
        sb.append("  \"end_time\": ").append(meta.getEndTime()).append(",\n");
        sb.append("  \"interval_us\": ").append(meta.getInterval()).append(",\n");
        sb.append("  \"number_of_ticks\": ").append(meta.getNumberOfTicks()).append(",\n");
        sb.append("  \"class_sources_count\": ").append(classSources.size()).append(",\n");

        // Aggregate WindowStatistics if present
        sb.append("  \"windows\": [");
        int wi = 0;
        for (var e : data.getTimeWindowStatisticsMap().entrySet()) {
            WindowStatistics ws = e.getValue();
            if (wi++ > 0) sb.append(",");
            sb.append("{\"ticks\":").append(ws.getTicks())
              .append(",\"tps\":").append(ws.getTps())
              .append(",\"mspt_median\":").append(ws.getMsptMedian())
              .append(",\"mspt_max\":").append(ws.getMsptMax()).append("}");
        }
        sb.append("],\n");

        sb.append("  \"threads\": [\n");
        List<ThreadNode> threads = new ArrayList<>(data.getThreadsList());
        threads.sort((a, b) -> Double.compare(sumTimes(b.getTimesList()), sumTimes(a.getTimesList())));
        int ti = 0;
        for (ThreadNode tn : threads) {
            double tMs = sumTimes(tn.getTimesList());
            if (tMs <= 0.0) continue;
            if (ti++ > 0) sb.append(",\n");

            Map<String, Double> selfClassMs = new HashMap<>();
            Map<String, Double> inclClassMs = new HashMap<>();
            Map<String, Double> selfModMs = new HashMap<>();
            Map<String, Double> inclModMs = new HashMap<>();

            List<StackTraceNode> roots = resolveChildren(tn, tn.getChildrenRefsList());
            if (roots.isEmpty() && tn.getChildrenCount() > 0 && tn.getChildrenRefsCount() == 0) {
                roots = tn.getChildrenList();
            }
            for (StackTraceNode root : roots) {
                walk(tn, root, classSources, selfClassMs, inclClassMs, selfModMs, inclModMs, new HashSet<>());
            }

            sb.append("    {\"name\":\"").append(esc(tn.getName())).append("\",\"total_ms\":").append(String.format(Locale.US, "%.2f", tMs));

            // Top inclusive spark-tagged mods
            List<Map.Entry<String, Double>> modEntries = new ArrayList<>(inclModMs.entrySet());
            modEntries.sort((a, b) -> Double.compare(b.getValue(), a.getValue()));
            sb.append(",\"top_mods\":[");
            for (int i = 0; i < Math.min(25, modEntries.size()); i++) {
                var e = modEntries.get(i);
                if (i > 0) sb.append(",");
                sb.append("{\"mod\":\"").append(esc(e.getKey())).append("\",\"incl_ms\":")
                  .append(String.format(Locale.US, "%.2f", e.getValue())).append(",\"self_ms\":")
                  .append(String.format(Locale.US, "%.2f", selfModMs.getOrDefault(e.getKey(), 0.0))).append("}");
            }
            sb.append("]");

            // Top self methods
            List<Map.Entry<String, Double>> selfEntries = new ArrayList<>(selfClassMs.entrySet());
            selfEntries.sort((a, b) -> Double.compare(b.getValue(), a.getValue()));
            sb.append(",\"top_self_frames\":[");
            for (int i = 0; i < Math.min(25, selfEntries.size()); i++) {
                var e = selfEntries.get(i);
                String[] parts = e.getKey().split("\\|", 2);
                if (i > 0) sb.append(",");
                sb.append("{\"frame\":\"").append(esc(parts[0])).append("\",\"mod\":\"").append(esc(parts.length > 1 ? parts[1] : ""))
                  .append("\",\"ms\":").append(String.format(Locale.US, "%.2f", e.getValue())).append("}");
            }
            sb.append("]}");
            if (ti >= 12) break;
        }
        sb.append("\n  ]\n}");
        System.out.println(sb.toString());
    }
}
