import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const NODES = [
  { x: 830, y: 185, r: 22, color: "#4fdcc7" },
  { x: 960, y: 265, r: 19, color: "#d6a642" },
  { x: 760, y: 315, r: 18, color: "#a685ff" },
  { x: 895, y: 385, r: 16, color: "#4fdcc7" },
  { x: 1045, y: 175, r: 14, color: "#a685ff" },
  { x: 1065, y: 395, r: 15, color: "#ea6b2b" },
  { x: 730, y: 455, r: 13, color: "#4f9e87" },
  { x: 980, y: 485, r: 14, color: "#4fdcc7" },
  { x: 910, y: 120, r: 12, color: "#e7c774" },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 5],
  [2, 6],
  [3, 7],
  [0, 8],
  [4, 8],
  [5, 7],
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#111417",
          color: "#e9edf0",
          position: "relative",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", inset: 0 }}
        >
          {EDGES.map(([aIdx, bIdx], i) => {
            const a = NODES[aIdx]!;
            const b = NODES[bIdx]!;
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#46535e"
                strokeWidth="2.5"
              />
            );
          })}
          {NODES.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.color}
              stroke="#181d21"
              strokeWidth="4"
            />
          ))}
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            maxWidth: "640px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: 18, height: 18, backgroundColor: "#d6a642" }} />
            <div style={{ width: 18, height: 18, backgroundColor: "#4f9e87" }} />
            <div style={{ width: 18, height: 18, backgroundColor: "#a685ff" }} />
            <div style={{ width: 18, height: 18, backgroundColor: "#ea6b2b" }} />
            <span style={{ fontSize: 22, color: "#9aa8b2", marginLeft: 8 }}>
              NeoForge 1.21.1 · 623 Mods · 10 Tiers
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, color: "#f3f6f4" }}>
              Lead &amp; Leylines
            </div>
            <div style={{ fontSize: 28, color: "#9aa8b2", lineHeight: 1.4 }}>
              Two doctrines collide across twenty fractured realities — precision brass ordnance meets astral sorcery.
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px", fontSize: 22, color: "#d6a642" }}>
            <span>Brass &amp; Ordnance</span>
            <span style={{ color: "#46535e" }}>·</span>
            <span style={{ color: "#a685ff" }}>Arcane Conduits</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
