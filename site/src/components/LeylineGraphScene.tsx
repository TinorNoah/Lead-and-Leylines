"use client";

import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { getDependencyChain, type LeylineGraph } from "@/lib/dependencies";
import type { DualityMode, SiteTheme } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  graph: LeylineGraph;
  mode: DualityMode;
  siteTheme: SiteTheme;
  active: boolean;
  onSelectMod: (mod: EnrichedMod) => void;
  onHoverChange: (info: { mod: EnrichedMod; upstream: number; downstream: number } | null) => void;
};

class GraphErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const NODE_DUMMY = new THREE.Object3D();
const SCRATCH_COLOR = new THREE.Color();

function GraphWorld({
  graph,
  mode,
  siteTheme,
  orbitRef,
  hoveredIndex,
  onHoverIndex,
  onSelectMod,
}: {
  graph: LeylineGraph;
  mode: DualityMode;
  siteTheme: SiteTheme;
  orbitRef: React.MutableRefObject<{ yaw: number; pitch: number; dragging: boolean }>;
  hoveredIndex: number | null;
  onHoverIndex: (idx: number | null) => void;
  onSelectMod: (mod: EnrichedMod) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const hoveredNode = hoveredIndex !== null ? graph.nodes[hoveredIndex] ?? null : null;

  const chain = useMemo(
    () => (hoveredNode ? getDependencyChain(hoveredNode.id, graph, 2) : null),
    [hoveredNode, graph],
  );

  // Build static line vertex positions + mutable color buffer.
  const { linePositions, lineColors } = useMemo(() => {
    const count = graph.edges.length;
    const positions = new Float32Array(count * 6);
    const colors = new Float32Array(count * 6);

    graph.edges.forEach((edge, i) => {
      const si = graph.nodeIndexById.get(edge.source);
      const ti = graph.nodeIndexById.get(edge.target);
      if (si === undefined || ti === undefined) return;
      const a = graph.nodes[si]!;
      const b = graph.nodes[ti]!;
      const offset = i * 6;
      positions[offset] = a.x;
      positions[offset + 1] = a.y;
      positions[offset + 2] = a.z;
      positions[offset + 3] = b.x;
      positions[offset + 4] = b.y;
      positions[offset + 5] = b.z;
    });

    return { linePositions: positions, lineColors: colors };
  }, [graph]);

  // Update node transforms once when graph changes.
  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    graph.nodes.forEach((node, i) => {
      NODE_DUMMY.position.set(node.x, node.y, node.z);
      const radius = Math.min(0.24, 0.068 + Math.sqrt(node.degree) * 0.032);
      NODE_DUMMY.scale.setScalar(radius);
      NODE_DUMMY.updateMatrix();
      mesh.setMatrixAt(i, NODE_DUMMY.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [graph]);

  // Update node & edge colors when hover chain or theme/mode changes.
  useEffect(() => {
    const mesh = instancedRef.current;
    const lines = linesRef.current;
    if (!mesh || !lines) return;

    const dark = siteTheme === "dark";
    const baseHex = mode === "leyline" ? (dark ? "#8b6ef3" : "#5b38b5") : dark ? "#c99b42" : "#9c6808";
    const hubHex = mode === "leyline" ? "#22d3ee" : "#39a4c2";
    const dimHex = dark ? "#2a3840" : "#b3bdb7";

    graph.nodes.forEach((node, i) => {
      if (chain) {
        if (hoveredIndex === i) {
          // HDR > 1.0 luminance triggers selective bloom.
          SCRATCH_COLOR.setRGB(1.9, 1.5, 0.65);
        } else if (chain.nodeIds.has(node.id)) {
          if (mode === "leyline") {
            SCRATCH_COLOR.setRGB(0.45, 1.55, 1.9);
          } else {
            SCRATCH_COLOR.setRGB(1.65, 1.25, 0.45);
          }
        } else {
          SCRATCH_COLOR.set(dimHex);
        }
      } else if (node.degree >= 4) {
        SCRATCH_COLOR.set(hubHex);
      } else {
        SCRATCH_COLOR.set(baseHex);
      }
      mesh.setColorAt(i, SCRATCH_COLOR);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    const colorAttr = lines.geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
    if (colorAttr) {
      const arr = colorAttr.array as Float32Array;
      graph.edges.forEach((_, i) => {
        const offset = i * 6;
        if (chain) {
          if (chain.edgeIndices.has(i)) {
            const r = mode === "leyline" ? 0.35 : 1.45;
            const g = mode === "leyline" ? 1.4 : 1.1;
            const b = mode === "leyline" ? 1.75 : 0.4;
            arr[offset] = r;
            arr[offset + 1] = g;
            arr[offset + 2] = b;
            arr[offset + 3] = r;
            arr[offset + 4] = g;
            arr[offset + 5] = b;
          } else {
            const v = dark ? 0.14 : 0.68;
            arr[offset] = v;
            arr[offset + 1] = v;
            arr[offset + 2] = v;
            arr[offset + 3] = v;
            arr[offset + 4] = v;
            arr[offset + 5] = v;
          }
        } else {
          const r = mode === "leyline" ? 0.48 : 0.72;
          const g = mode === "leyline" ? 0.44 : 0.56;
          const b = mode === "leyline" ? 0.85 : 0.24;
          arr[offset] = r;
          arr[offset + 1] = g;
          arr[offset + 2] = b;
          arr[offset + 3] = r;
          arr[offset + 4] = g;
          arr[offset + 5] = b;
        }
      });
      colorAttr.needsUpdate = true;
    }
  }, [graph, chain, hoveredIndex, mode, siteTheme]);

  useFrame((_, delta) => {
    const g = rootRef.current;
    if (!g) return;
    if (!orbitRef.current.dragging && hoveredIndex === null) {
      orbitRef.current.yaw += delta * 0.11;
    }
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, orbitRef.current.yaw, 7, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, orbitRef.current.pitch, 7, delta);
  });

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (typeof event.instanceId === "number") {
      document.body.style.cursor = "pointer";
      onHoverIndex(event.instanceId);
    }
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "";
    onHoverIndex(null);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (typeof event.instanceId === "number") {
      const node = graph.nodes[event.instanceId];
      if (node) onSelectMod(node.mod);
    }
  };

  return (
    <group ref={rootRef} position={[1.9, 0, 0]}>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={hoveredIndex !== null ? 0.85 : 0.28}
          toneMapped={false}
        />
      </lineSegments>

      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, graph.nodes.length]}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

export function LeylineGraphScene({
  graph,
  mode,
  siteTheme,
  active,
  onSelectMod,
  onHoverChange,
}: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const orbitRef = useRef({ yaw: 0.35, pitch: 0.16, dragging: false });
  const dragStartRef = useRef({ x: 0, y: 0, yaw: 0.35, pitch: 0.16 });

  useEffect(() => {
    if (hoveredIndex === null) {
      onHoverChange(null);
      return;
    }
    const node = graph.nodes[hoveredIndex];
    if (!node) {
      onHoverChange(null);
      return;
    }
    const chain = getDependencyChain(node.id, graph, 2);
    onHoverChange({
      mod: node.mod,
      upstream: chain.upstream.length,
      downstream: chain.downstream.length,
    });
  }, [hoveredIndex, graph, onHoverChange]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <GraphErrorBoundary fallback={null}>
      <div
        className="h-full w-full cursor-grab active:cursor-grabbing"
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
          if (!orbitRef.current.dragging) return;
          const dx = e.clientX - dragStartRef.current.x;
          const dy = e.clientY - dragStartRef.current.y;
          orbitRef.current.yaw = dragStartRef.current.yaw + dx * 0.006;
          orbitRef.current.pitch = Math.max(
            -0.75,
            Math.min(0.75, dragStartRef.current.pitch + dy * 0.005),
          );
        }}
        onPointerUp={() => {
          orbitRef.current.dragging = false;
        }}
        onPointerLeave={() => {
          orbitRef.current.dragging = false;
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0.4, 11.2], fov: 42 }}
          gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        >
          <GraphWorld
            graph={graph}
            mode={mode}
            siteTheme={siteTheme}
            orbitRef={orbitRef}
            hoveredIndex={hoveredIndex}
            onHoverIndex={setHoveredIndex}
            onSelectMod={onSelectMod}
          />
          <EffectComposer multisampling={0}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.78}
              intensity={0.65}
            />
          </EffectComposer>
        </Canvas>
      </div>
    </GraphErrorBoundary>
  );
}
