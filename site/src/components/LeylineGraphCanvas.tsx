"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { getDependencyChain, type LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  graph: LeylineGraph;
  mode: DualityMode;
  active: boolean;
  externalHoveredId?: string | null;
  onSelectMod: (mod: EnrichedMod) => void;
  onHoverChange: (info: { mod: EnrichedMod; upstream: number; downstream: number } | null) => void;
  onReady?: () => void;
};

type FrameBuffers = {
  sx: Float32Array;
  sy: Float32Array;
  depth: Float32Array;
  order: Uint16Array;
};

/**
 * High-DPI 2D `<canvas>` dependency graph renderer for >300 visible nodes.
 * Uses a Web Worker for 3D projection & depth sorting, reads all colors from CSS custom properties
 * (never hardcoding theme colors in JSX), caps DPR at 2, and pauses on visibilitychange / off-screen.
 */
export function LeylineGraphCanvas({
  graph,
  mode,
  active,
  externalHoveredId = null,
  onSelectMod,
  onHoverChange,
  onReady,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const buffersRef = useRef<FrameBuffers | null>(null);
  const orbitRef = useRef({ yaw: 0.35, pitch: 0.16, dragging: false });
  const dragStartRef = useRef({ x: 0, y: 0, yaw: 0.35, pitch: 0.16 });
  const sizeRef = useRef({ width: 680, height: 460 });
  const readyFiredRef = useRef(false);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const externalIndex =
    externalHoveredId !== null && externalHoveredId !== undefined
      ? (graph.nodeIndexById.get(externalHoveredId) ?? null)
      : null;
  const activeIdx = hoveredIdx ?? externalIndex;
  const activeNode = activeIdx !== null ? graph.nodes[activeIdx] ?? null : null;

  const activeChain = useMemo(
    () => (activeNode ? getDependencyChain(activeNode.id, graph, 2) : null),
    [activeNode, graph],
  );

  useEffect(() => {
    if (!activeNode) {
      onHoverChange(null);
      return;
    }
    const chain = getDependencyChain(activeNode.id, graph, 2);
    onHoverChange({
      mod: activeNode.mod,
      upstream: chain.upstream.length,
      downstream: chain.downstream.length,
    });
  }, [activeNode, graph, onHoverChange]);

  // Pre-build flat coordinate arrays + radii for worker initialization
  const workerInitData = useMemo(() => {
    const count = graph.nodes.length;
    const leadCoords = new Float32Array(count * 3);
    const leyCoords = new Float32Array(count * 3);
    const radii = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      const n = graph.nodes[i]!;
      const o = i * 3;
      leadCoords[o] = n.x;
      leadCoords[o + 1] = n.y;
      leadCoords[o + 2] = n.z;
      leyCoords[o] = n.constellationX;
      leyCoords[o + 1] = n.constellationY;
      leyCoords[o + 2] = n.constellationZ;
      radii[i] = Math.min(10.5, Math.max(2.6, 2.6 + Math.log1p(n.downstreamCount) * 2.1));
    }

    const edgeIndices = new Int32Array(graph.edges.length * 2);
    for (let i = 0; i < graph.edges.length; i += 1) {
      const e = graph.edges[i]!;
      edgeIndices[i * 2] = graph.nodeIndexById.get(e.source) ?? -1;
      edgeIndices[i * 2 + 1] = graph.nodeIndexById.get(e.target) ?? -1;
    }

    const topHubSet = new Set(graph.topHubIds.slice(0, 12));
    return { count, leadCoords, leyCoords, radii, edgeIndices, topHubSet };
  }, [graph]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let lastDraw = 0;

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      const get = (k: string, fb: string) => cs.getPropertyValue(k).trim() || fb;
      const catColors = graph.nodes.map((n) =>
        get(`--graph-cat-${n.mod.category}`, get("--accent", "#D4A537")),
      );
      return {
        link: get("--graph-link", "#D4A537"),
        highlight: get("--graph-highlight", "#FF7A1A"),
        pulse: get("--graph-pulse", "#F0C45D"),
        halo: get("--graph-halo", "#F0C45D"),
        ring: get("--graph-ring", "#1C2126"),
        ink: get("--ink", "#E8E4DA"),
        linkOpacity: Number.parseFloat(get("--graph-link-opacity", "0.28")) || 0.28,
        catColors,
      };
    };

    let palette = readPalette();
    const attrObs = new MutationObserver(() => {
      palette = readPalette();
    });
    attrObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode", "data-theme"],
    });

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(200, Math.floor(rect.width));
      const h = Math.max(180, Math.floor(rect.height));
      sizeRef.current = { width: w, height: h };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    // Spawn Web Worker for off-main-thread 3D math; fall back inline if Worker fails.
    let worker: Worker | null = null;
    try {
      worker = new Worker(new URL("../workers/graphPhysics.worker.ts", import.meta.url));
      workerRef.current = worker;
      worker.postMessage({
        type: "init",
        leadCoords: workerInitData.leadCoords.slice(),
        leyCoords: workerInitData.leyCoords.slice(),
        radii: workerInitData.radii.slice(),
        count: workerInitData.count,
      });
      worker.onmessage = (ev: MessageEvent<{ type: string } & FrameBuffers>) => {
        if (ev.data?.type === "frame") {
          buffersRef.current = {
            sx: ev.data.sx,
            sy: ev.data.sy,
            depth: ev.data.depth,
            order: ev.data.order,
          };
          if (!readyFiredRef.current) {
            readyFiredRef.current = true;
            onReady?.();
          }
        }
      };
    } catch {
      worker = null;
    }

    const computeFallbackFrame = (): FrameBuffers => {
      const count = workerInitData.count;
      const coords = mode === "leyline" ? workerInitData.leyCoords : workerInitData.leadCoords;
      const cosY = Math.cos(orbitRef.current.yaw);
      const sinY = Math.sin(orbitRef.current.yaw);
      const cosX = Math.cos(orbitRef.current.pitch);
      const sinX = Math.sin(orbitRef.current.pitch);

      const sx = new Float32Array(count);
      const sy = new Float32Array(count);
      const depth = new Float32Array(count);
      const order = new Uint16Array(count);

      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < count; i += 1) {
        const o = i * 3;
        const x = coords[o]!;
        const y = coords[o + 1]!;
        const z = coords[o + 2]!;
        const rx = x * cosY - z * sinY;
        const rz = x * sinY + z * cosY;
        const ry = y * cosX - rz * sinX;
        sx[i] = rx;
        sy[i] = ry;
        depth[i] = y * sinX + rz * cosX;
        order[i] = i;
        if (rx < minX) minX = rx;
        if (rx > maxX) maxX = rx;
        if (ry < minY) minY = ry;
        if (ry > maxY) maxY = ry;
      }
      const { width, height } = sizeRef.current;
      const scale = Math.min((width - 76) / Math.max(1, maxX - minX), (height - 60) / Math.max(1, maxY - minY));
      const midX = (minX + maxX) * 0.5;
      const midY = (minY + maxY) * 0.5;
      for (let i = 0; i < count; i += 1) {
        sx[i] = width * 0.5 + (sx[i]! - midX) * scale;
        sy[i] = height * 0.5 - (sy[i]! - midY) * scale;
      }
      order.sort((a, b) => depth[a]! - depth[b]!);
      return { sx, sy, depth, order };
    };

    const draw = (now: number) => {
      if (disposed || !active || document.visibilityState === "hidden") return;
      rafId = requestAnimationFrame(draw);

      if (now - lastDraw < 28) return;
      const dt = Math.min(0.06, (now - (lastDraw || now)) / 1000);
      lastDraw = now;

      if (!orbitRef.current.dragging && activeIdx === null) {
        orbitRef.current.yaw += dt * (mode === "lead" ? 0.08 : 0.11);
      }

      const { width, height } = sizeRef.current;
      if (worker) {
        worker.postMessage({
          type: "step",
          mode,
          yaw: orbitRef.current.yaw,
          pitch: orbitRef.current.pitch,
          width,
          height,
        });
      } else {
        buffersRef.current = computeFallbackFrame();
        if (!readyFiredRef.current) {
          readyFiredRef.current = true;
          onReady?.();
        }
      }

      const buf = buffersRef.current;
      if (!buf) return;

      ctx.clearRect(0, 0, width, height);
      const isLead = mode === "lead";

      // 1. Draw edges
      const edgeIdx = workerInitData.edgeIndices;
      for (let e = 0; e < graph.edges.length; e += 1) {
        const si = edgeIdx[e * 2]!;
        const ti = edgeIdx[e * 2 + 1]!;
        if (si < 0 || ti < 0) continue;

        const highlighted = activeChain?.edgeIndices.has(e) ?? false;
        const dimmed = Boolean(activeChain) && !highlighted;

        const x1 = buf.sx[si]!;
        const y1 = buf.sy[si]!;
        const x2 = buf.sx[ti]!;
        const y2 = buf.sy[ti]!;

        ctx.beginPath();
        if (isLead) {
          const mx = (x1 + x2) * 0.5;
          ctx.moveTo(x1, y1);
          ctx.lineTo(mx, y1);
          ctx.lineTo(mx, y2);
          ctx.lineTo(x2, y2);
        } else {
          const dx = x2 - x1;
          const dy = y2 - y1;
          const len = Math.hypot(dx, dy) || 1;
          const bend = Math.min(30, len * 0.16) * (e % 2 === 0 ? 1 : -1);
          const cx = (x1 + x2) * 0.5 - (dy / len) * bend;
          const cy = (y1 + y2) * 0.5 + (dx / len) * bend;
          ctx.moveTo(x1, y1);
          ctx.quadraticCurveTo(cx, cy, x2, y2);
        }

        ctx.strokeStyle = highlighted ? palette.highlight : palette.link;
        ctx.lineWidth = highlighted ? 1.8 : 0.95;
        ctx.globalAlpha = dimmed ? 0.08 : highlighted ? 0.92 : palette.linkOpacity;
        ctx.stroke();
      }

      // 2. Draw depth-sorted nodes
      const placedBoxes: Array<[number, number, number, number]> = [];
      for (let k = 0; k < buf.order.length; k += 1) {
        const i = buf.order[k]!;
        const node = graph.nodes[i]!;
        const x = buf.sx[i]!;
        const y = buf.sy[i]!;
        const r = workerInitData.radii[i]! + (activeIdx === i ? 2.2 : 0);
        const inChain = activeChain?.nodeIds.has(node.id) ?? false;
        const dimmed = Boolean(activeChain) && !inChain;
        const isHub = node.downstreamCount >= 3 || node.degree >= 5;

        ctx.globalAlpha = dimmed ? 0.16 : activeIdx === i ? 1 : isHub ? 0.98 : 0.86;
        ctx.fillStyle = inChain ? palette.highlight : palette.catColors[i]!;
        ctx.strokeStyle = inChain ? palette.ring : isHub ? palette.halo : palette.ring;
        ctx.lineWidth = inChain ? 1.5 : isHub ? 1.4 : 0.7;

        if (isLead) {
          ctx.save();
          ctx.translate(x, y);
          if (isHub) ctx.rotate(Math.PI * 0.25);
          ctx.beginPath();
          ctx.rect(-r * 0.88, -r * 0.88, r * 1.76, r * 1.76);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else {
          if (isHub && !dimmed) {
            ctx.beginPath();
            ctx.arc(x, y, r + 3.5, 0, Math.PI * 2);
            ctx.strokeStyle = palette.halo;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Hub labels with simple non-overlap placement
        if (workerInitData.topHubSet.has(node.id) && !dimmed) {
          const text = displayName(node.mod.name);
          const halfW = Math.max(36, Math.min(96, text.length * 3.4 + 10));
          const lx = Math.max(halfW + 6, Math.min(width - halfW - 6, x));
          const ly = y < 44 ? y + r + 14 : y - r - 9;
          const overlaps = placedBoxes.some(
            ([bx1, bx2, by1, by2]) =>
              lx - halfW < bx2 && lx + halfW > bx1 && ly - 10 < by2 && ly + 10 > by1,
          );
          if (!overlaps) {
            placedBoxes.push([lx - halfW, lx + halfW, ly - 10, ly + 10]);
            ctx.save();
            ctx.globalAlpha = 0.92;
            ctx.font = isLead
              ? '600 10px "IBM Plex Mono", monospace'
              : 'italic 600 12px "Cormorant Garamond", Georgia, serif';
            ctx.textAlign = "center";
            ctx.lineWidth = 3;
            ctx.strokeStyle = palette.ring;
            ctx.strokeText(text, lx, ly);
            ctx.fillStyle = palette.ink;
            ctx.fillText(text, lx, ly);
            ctx.restore();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const onVis = () => {
      if (document.visibilityState === "hidden") {
        cancelAnimationFrame(rafId);
      } else if (active) {
        lastDraw = 0;
        rafId = requestAnimationFrame(draw);
      }
    };

    if (active) {
      rafId = requestAnimationFrame(draw);
    }
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      attrObs.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      worker?.terminate();
      workerRef.current = null;
    };
  }, [active, activeChain, activeIdx, graph, mode, onReady, workerInitData]);

  const hitTestNode = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    const buf = buffersRef.current;
    if (!canvas || !buf) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    for (let k = buf.order.length - 1; k >= 0; k -= 1) {
      const idx = buf.order[k]!;
      const dx = x - buf.sx[idx]!;
      const dy = y - buf.sy[idx]!;
      const hitR = workerInitData.radii[idx]! + 6;
      if (dx * dx + dy * dy <= hitR * hitR) {
        return idx;
      }
    }
    return null;
  };

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Interactive ${mode === "lead" ? "circuit" : "constellation"} canvas of ${graph.nodes.length} mods and ${graph.edges.length} links`}
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(e) => {
        orbitRef.current.dragging = true;
        dragStartRef.current = {
          x: e.clientX,
          y: e.clientY,
          yaw: orbitRef.current.yaw,
          pitch: orbitRef.current.pitch,
        };
      }}
      onPointerMove={(e) => {
        if (orbitRef.current.dragging) {
          const dx = e.clientX - dragStartRef.current.x;
          const dy = e.clientY - dragStartRef.current.y;
          orbitRef.current.yaw = dragStartRef.current.yaw + dx * 0.006;
          orbitRef.current.pitch = Math.max(
            -0.75,
            Math.min(0.75, dragStartRef.current.pitch + dy * 0.005),
          );
          return;
        }
        const hit = hitTestNode(e.clientX, e.clientY);
        setHoveredIdx(hit);
        if (canvasRef.current) {
          canvasRef.current.style.cursor = hit !== null ? "pointer" : "grab";
        }
      }}
      onPointerUp={(e) => {
        const moved = Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y);
        orbitRef.current.dragging = false;
        if (moved < 5) {
          const hit = hitTestNode(e.clientX, e.clientY);
          if (hit !== null) {
            const node = graph.nodes[hit];
            if (node) onSelectMod(node.mod);
          }
        }
      }}
      onPointerLeave={() => {
        orbitRef.current.dragging = false;
        setHoveredIdx(null);
      }}
    />
  );
}
