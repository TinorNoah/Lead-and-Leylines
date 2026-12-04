"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { getGraphNodeHex } from "@/lib/categoryThemes";
import { getDependencyChain, type GraphNode, type LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import type { DualityMode, SiteTheme } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  graph: LeylineGraph;
  mode: DualityMode;
  siteTheme: SiteTheme;
  active: boolean;
  externalHoveredId?: string | null;
  onSelectMod: (mod: EnrichedMod) => void;
  onHoverChange: (info: { mod: EnrichedMod; upstream: number; downstream: number } | null) => void;
  onReady?: () => void;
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
const SCRATCH_VEC = new THREE.Vector3();

const CIRCLE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aNodeColor;
  attribute float aNodeAlpha;
  attribute float aNodeHub;
  varying vec2 vQuadUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHub;
  varying float vFogDepth;

  void main() {
    vQuadUv = position.xy;
    vColor = aNodeColor;
    vAlpha = aNodeAlpha;
    vHub = aNodeHub;

    vec4 worldOrigin = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float scale = length(instanceMatrix[0].xyz);
    vec4 mvOrigin = modelViewMatrix * worldOrigin;
    vec4 mvPos = mvOrigin + vec4(position.xy * scale, 0.0, 0.0);

    vFogDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CIRCLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uFogColor;
  uniform vec3 uAccentColor;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uIsLight;
  varying vec2 vQuadUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHub;
  varying float vFogDepth;

  void main() {
    float dist = length(vQuadUv);
    if (dist > 1.0) discard;

    float circleMask = smoothstep(1.0, 0.84, dist);
    float hubLift = mix(1.0, 1.18, vHub * (1.0 - uIsLight));
    float core = mix(1.0 + smoothstep(0.65, 0.0, dist) * 0.2, 1.0, uIsLight) * hubLift;
    float ring = smoothstep(0.70, 0.80, dist) * smoothstep(0.98, 0.88, dist) * vHub;
    float fogFactor = smoothstep(uFogNear, uFogFar, vFogDepth);

    vec3 baseRgb = vColor * core;
    vec3 rimColor = uAccentColor * mix(1.18, 1.0, uIsLight);
    vec3 nodeRgb = mix(baseRgb, rimColor, ring * 0.85);
    vec3 rgb = mix(nodeRgb, uFogColor, fogFactor * 0.78);
    float alpha = circleMask * max(vAlpha, ring * 0.9) * (1.0 - fogFactor * 0.45);
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(rgb, alpha);
  }
`;

function nodeRadiusFor(node: GraphNode, boundingRadius: number): number {
  const scaleFactor = Math.max(0.95, boundingRadius / 8.5);
  const base = 0.11 + Math.log1p(node.downstreamCount) * 0.082;
  return Math.min(0.46, Math.max(0.11, base)) * scaleFactor;
}

function GraphWorld({
  graph,
  mode,
  siteTheme,
  orbitRef,
  hoveredIndex,
  hubEntries,
  labelElsRef,
  onHoverIndex,
  onSelectMod,
}: {
  graph: LeylineGraph;
  mode: DualityMode;
  siteTheme: SiteTheme;
  orbitRef: React.MutableRefObject<{ yaw: number; pitch: number; dragging: boolean }>;
  hoveredIndex: number | null;
  hubEntries: Array<{ index: number; node: GraphNode }>;
  labelElsRef: React.MutableRefObject<Array<HTMLSpanElement | null>>;
  onHoverIndex: (idx: number | null) => void;
  onSelectMod: (mod: EnrichedMod) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const visualMeshRef = useRef<THREE.InstancedMesh>(null);
  const hitMeshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  const { camera, size } = useThree();

  const isLight = siteTheme === "light";
  const surfaceHex = isLight ? "#f7f8f5" : "#192328";
  const accentHex = isLight ? "#2b2a26" : mode === "leyline" ? "#c4b5fd" : "#f0c65a";
  const graphRadius = Math.max(4, graph.boundingRadius);

  // Dynamically fit bounding sphere inside the graph column with tight full-frame padding.
  const { camZ, fogNear, fogFar } = useMemo(() => {
    const persp = camera as THREE.PerspectiveCamera;
    const vFov = THREE.MathUtils.degToRad(persp.fov || 40);
    const aspect = Math.max(0.85, size.width / Math.max(1, size.height));
    const vTan = Math.tan(vFov / 2);
    const hTan = vTan * aspect;
    const pad = 0.98;
    const distV = (graphRadius * pad) / vTan;
    const distH = (graphRadius * pad) / hTan;
    const z = Math.max(distV, distH);
    return {
      camZ: z,
      fogNear: Math.max(1, z - graphRadius * 0.25),
      fogFar: z + graphRadius * 1.45,
    };
  }, [camera, size.width, size.height, graphRadius]);

  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.position.z - camZ) > 0.05) {
      persp.position.set(0, 0, camZ);
      persp.updateProjectionMatrix();
    }
  }, [camera, camZ]);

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

  const { nodeColorArray, nodeAlphaArray, nodeHubArray } = useMemo(() => {
    const count = graph.nodes.length;
    const hubs = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const node = graph.nodes[i]!;
      hubs[i] = node.downstreamCount >= 3 || node.degree >= 5 ? 1 : 0;
    }
    return {
      nodeColorArray: new Float32Array(count * 3),
      nodeAlphaArray: new Float32Array(count).fill(1),
      nodeHubArray: hubs,
    };
  }, [graph.nodes]);

  const shaderUniforms = useMemo(
    () => ({
      uFogColor: { value: new THREE.Color(surfaceHex) },
      uAccentColor: { value: new THREE.Color(accentHex) },
      uFogNear: { value: fogNear },
      uFogFar: { value: fogFar },
      uIsLight: { value: isLight ? 1 : 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    const mat = shaderRef.current;
    if (!mat) return;
    mat.uniforms.uFogColor!.value.set(surfaceHex);
    mat.uniforms.uAccentColor!.value.set(accentHex);
    mat.uniforms.uFogNear!.value = fogNear;
    mat.uniforms.uFogFar!.value = fogFar;
    mat.uniforms.uIsLight!.value = isLight ? 1 : 0;
  }, [surfaceHex, accentHex, fogNear, fogFar, isLight]);

  useEffect(() => {
    const visualMesh = visualMeshRef.current;
    const hitMesh = hitMeshRef.current;
    if (!visualMesh || !hitMesh) return;

    graph.nodes.forEach((node, i) => {
      NODE_DUMMY.position.set(node.x, node.y, node.z);
      const radius = nodeRadiusFor(node, graphRadius);
      NODE_DUMMY.scale.setScalar(radius);
      NODE_DUMMY.updateMatrix();
      visualMesh.setMatrixAt(i, NODE_DUMMY.matrix);

      NODE_DUMMY.scale.setScalar(radius * 1.35);
      NODE_DUMMY.updateMatrix();
      hitMesh.setMatrixAt(i, NODE_DUMMY.matrix);
    });

    visualMesh.instanceMatrix.needsUpdate = true;
    hitMesh.instanceMatrix.needsUpdate = true;
  }, [graph, graphRadius]);

  useEffect(() => {
    const visualMesh = visualMeshRef.current;
    const lines = linesRef.current;
    if (!visualMesh || !lines) return;

    const dimHex = isLight ? "#b8c2bc" : "#2a3840";

    graph.nodes.forEach((node, i) => {
      let alpha = 0.92;
      if (chain) {
        if (hoveredIndex === i) {
          if (isLight) SCRATCH_COLOR.set("#005f78");
          else SCRATCH_COLOR.setRGB(1.85, 1.45, 0.65);
          alpha = 1.0;
        } else if (chain.nodeIds.has(node.id)) {
          if (isLight) SCRATCH_COLOR.set(mode === "leyline" ? "#4c2c9e" : "#8a5a08");
          else if (mode === "leyline") SCRATCH_COLOR.setRGB(0.38, 1.5, 1.85);
          else SCRATCH_COLOR.setRGB(1.55, 1.18, 0.42);
          alpha = 1.0;
        } else {
          SCRATCH_COLOR.set(dimHex);
          alpha = isLight ? 0.28 : 0.18;
        }
      } else {
        SCRATCH_COLOR.set(getGraphNodeHex(node.mod.category, mode, siteTheme));
        alpha = node.downstreamCount >= 3 || node.degree >= 5 ? 1.0 : 0.9;
      }

      const offset = i * 3;
      nodeColorArray[offset] = SCRATCH_COLOR.r;
      nodeColorArray[offset + 1] = SCRATCH_COLOR.g;
      nodeColorArray[offset + 2] = SCRATCH_COLOR.b;
      nodeAlphaArray[i] = alpha;
    });

    const colorAttr = visualMesh.geometry.getAttribute("aNodeColor") as THREE.InstancedBufferAttribute | undefined;
    const alphaAttr = visualMesh.geometry.getAttribute("aNodeAlpha") as THREE.InstancedBufferAttribute | undefined;
    if (colorAttr) colorAttr.needsUpdate = true;
    if (alphaAttr) alphaAttr.needsUpdate = true;

    const lineColorAttr = lines.geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
    if (lineColorAttr) {
      const arr = lineColorAttr.array as Float32Array;
      graph.edges.forEach((_, i) => {
        const offset = i * 6;
        if (chain) {
          if (chain.edgeIndices.has(i)) {
            const r = isLight ? 0.0 : mode === "leyline" ? 0.32 : 1.4;
            const g = isLight ? 0.37 : mode === "leyline" ? 1.35 : 1.05;
            const b = isLight ? 0.47 : mode === "leyline" ? 1.7 : 0.38;
            arr[offset] = r;
            arr[offset + 1] = g;
            arr[offset + 2] = b;
            arr[offset + 3] = r;
            arr[offset + 4] = g;
            arr[offset + 5] = b;
          } else {
            const v = isLight ? 0.72 : 0.14;
            arr[offset] = v;
            arr[offset + 1] = v;
            arr[offset + 2] = v;
            arr[offset + 3] = v;
            arr[offset + 4] = v;
            arr[offset + 5] = v;
          }
        } else if (isLight) {
          // Ink #2b2a26 links on Paper for high contrast
          arr[offset] = 0.169;
          arr[offset + 1] = 0.165;
          arr[offset + 2] = 0.149;
          arr[offset + 3] = 0.169;
          arr[offset + 4] = 0.165;
          arr[offset + 5] = 0.149;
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
      lineColorAttr.needsUpdate = true;
    }
  }, [graph, chain, hoveredIndex, mode, siteTheme, isLight, nodeColorArray, nodeAlphaArray]);

  const placedCoordsRef = useRef<Array<[number, number, number]>>([]);

  useFrame((_, delta) => {
    const g = rootRef.current;
    if (!g) return;
    if (!orbitRef.current.dragging && hoveredIndex === null) {
      orbitRef.current.yaw += delta * 0.1;
    }
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, orbitRef.current.yaw, 7, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, orbitRef.current.pitch, 7, delta);
    g.updateMatrixWorld();

    // Project top 12 hub labels directly onto DOM refs with bounding collision avoidance.
    const placed = placedCoordsRef.current;
    placed.length = 0;
    const minSafeX = 58;
    const maxSafeX = size.width - 58;

    for (let k = 0; k < hubEntries.length; k += 1) {
      const el = labelElsRef.current[k];
      if (!el) continue;
      const entry = hubEntries[k]!;
      if (chain && !chain.nodeIds.has(entry.node.id)) {
        el.style.opacity = "0";
        continue;
      }

      SCRATCH_VEC.set(entry.node.x, entry.node.y, entry.node.z).applyMatrix4(g.matrixWorld);
      SCRATCH_VEC.project(camera);

      if (SCRATCH_VEC.z < -1 || SCRATCH_VEC.z > 1) {
        el.style.opacity = "0";
        continue;
      }

      const sx = (SCRATCH_VEC.x * 0.5 + 0.5) * size.width;
      const sy = (-SCRATCH_VEC.y * 0.5 + 0.5) * size.height;

      if (sx < minSafeX || sx > maxSafeX || sy < 24 || sy > size.height - 22) {
        el.style.opacity = "0";
        continue;
      }

      const halfW = Math.max(46, Math.min(100, displayName(entry.node.mod.name).length * 4 + 14));
      let collides = false;
      for (let p = 0; p < placed.length; p += 1) {
        const [px, py, pHalfW] = placed[p]!;
        if (Math.abs(sx - px) < halfW + pHalfW + 4 && Math.abs(sy - py) < 28) {
          collides = true;
          break;
        }
      }
      if (collides) {
        el.style.opacity = "0";
        continue;
      }

      placed.push([sx, sy, halfW]);
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -145%)`;
      el.style.opacity = chain ? "1" : "0.9";
    }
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
    <>
      <fog attach="fog" args={[surfaceHex, fogNear, fogFar]} />
      <group ref={rootRef} position={[0, 0, 0]}>
        <lineSegments ref={linesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
            <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={hoveredIndex !== null ? 0.85 : isLight ? 0.36 : 0.28}
            blending={THREE.NormalBlending}
            toneMapped={false}
          />
        </lineSegments>

        {/* Crisp antialiased billboard circle nodes */}
        <instancedMesh
          ref={visualMeshRef}
          args={[undefined, undefined, graph.nodes.length]}
          frustumCulled={false}
        >
          <planeGeometry args={[2, 2]}>
            <instancedBufferAttribute attach="attributes-aNodeColor" args={[nodeColorArray, 3]} />
            <instancedBufferAttribute attach="attributes-aNodeAlpha" args={[nodeAlphaArray, 1]} />
            <instancedBufferAttribute attach="attributes-aNodeHub" args={[nodeHubArray, 1]} />
          </planeGeometry>
          <shaderMaterial
            ref={shaderRef}
            vertexShader={CIRCLE_VERTEX_SHADER}
            fragmentShader={CIRCLE_FRAGMENT_SHADER}
            uniforms={shaderUniforms}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </instancedMesh>

        {/* Invisible spherical raycast proxies */}
        <instancedMesh
          ref={hitMeshRef}
          args={[undefined, undefined, graph.nodes.length]}
          frustumCulled={false}
          onPointerMove={handlePointerMove}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <sphereGeometry args={[1, 8, 6]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </instancedMesh>
      </group>
    </>
  );
}

export function LeylineGraphScene({
  graph,
  mode,
  siteTheme,
  active,
  externalHoveredId = null,
  onSelectMod,
  onHoverChange,
  onReady,
}: Props) {
  const [pointerHoveredIndex, setPointerHoveredIndex] = useState<number | null>(null);
  const orbitRef = useRef({ yaw: 0.35, pitch: 0.16, dragging: false });
  const dragStartRef = useRef({ x: 0, y: 0, yaw: 0.35, pitch: 0.16 });
  const labelElsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const readyFiredRef = useRef(false);

  const externalIndex =
    externalHoveredId !== null && externalHoveredId !== undefined
      ? (graph.nodeIndexById.get(externalHoveredId) ?? null)
      : null;
  const hoveredIndex = pointerHoveredIndex ?? externalIndex;

  const hubEntries = useMemo(() => {
    const out: Array<{ index: number; node: GraphNode }> = [];
    for (const id of graph.topHubIds.slice(0, 12)) {
      const idx = graph.nodeIndexById.get(id);
      if (idx === undefined) continue;
      const node = graph.nodes[idx];
      if (node) out.push({ index: idx, node });
    }
    return out;
  }, [graph]);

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
        className="relative h-full w-full cursor-grab active:cursor-grabbing"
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
          camera={{ position: [0, 0, 22], fov: 40 }}
          gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
          onCreated={() => {
            if (!readyFiredRef.current) {
              readyFiredRef.current = true;
              onReady?.();
            }
          }}
        >
          <GraphWorld
            graph={graph}
            mode={mode}
            siteTheme={siteTheme}
            orbitRef={orbitRef}
            hoveredIndex={hoveredIndex}
            hubEntries={hubEntries}
            labelElsRef={labelElsRef}
            onHoverIndex={setPointerHoveredIndex}
            onSelectMod={onSelectMod}
          />
          {siteTheme === "dark" ? (
            <EffectComposer multisampling={0}>
              <Bloom mipmapBlur luminanceThreshold={1.08} intensity={0.46} />
            </EffectComposer>
          ) : null}
        </Canvas>

        {/* Crisp HTML labels for top 12 dependency hubs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {hubEntries.map((entry, idx) => (
            <span
              key={entry.node.id}
              ref={(el) => {
                labelElsRef.current[idx] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute left-0 top-0 whitespace-nowrap rounded-[2px] border border-rule/80 bg-surface/90 px-1.5 py-0.5 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur-[2px] transition-opacity duration-150"
            >
              {displayName(entry.node.mod.name)}
            </span>
          ))}
        </div>
      </div>
    </GraphErrorBoundary>
  );
}
