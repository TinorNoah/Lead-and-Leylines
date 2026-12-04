"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { getGraphNodeHex } from "@/lib/categoryThemes";
import { getDependencyChain, type GraphNode, type LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import { readGraphTokens } from "@/lib/graphTokens";
import type { DualityMode, SiteTheme } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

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
const SEGMENTS_PER_EDGE = 10;

const CIRCLE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aNodeColor;
  attribute float aNodeAlpha;
  attribute float aNodeHub;
  attribute float aNodePhase;
  varying vec2 vQuadUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHub;
  varying float vPhase;
  varying float vFogDepth;

  void main() {
    vQuadUv = position.xy;
    vColor = aNodeColor;
    vAlpha = aNodeAlpha;
    vHub = aNodeHub;
    vPhase = aNodePhase;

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
  uniform float uIsLead;
  uniform float uTime;
  varying vec2 vQuadUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHub;
  varying float vPhase;
  varying float vFogDepth;

  void main() {
    float circleDist = length(vQuadUv);
    float boxDist = max(abs(vQuadUv.x), abs(vQuadUv.y));
    float octDist = max(boxDist * 0.94, (abs(vQuadUv.x) + abs(vQuadUv.y)) * 0.72);
    float dist = mix(circleDist, octDist, uIsLead);
    if (dist > 1.0) discard;

    float mask = smoothstep(1.0, mix(0.76, 0.91, uIsLead), dist);
    float twinkle = mix(0.78 + 0.22 * sin(uTime * 1.45 + vPhase), 1.0, uIsLead);
    float hubLift = mix(1.0, 1.24, vHub * (1.0 - uIsLight));
    float core = mix(1.0 + smoothstep(0.65, 0.0, dist) * 0.28, 1.0, uIsLight) * hubLift * twinkle;
    float halo = (1.0 - uIsLead) * smoothstep(0.98, 0.42, dist) * 0.26 * vHub * twinkle;
    float ring = smoothstep(0.70, 0.80, dist) * smoothstep(0.98, 0.88, dist) * vHub;
    float fogFactor = smoothstep(uFogNear, uFogFar, vFogDepth);

    vec3 baseRgb = vColor * core + uAccentColor * halo;
    vec3 rimColor = uAccentColor * mix(1.2, 1.0, uIsLight);
    vec3 nodeRgb = mix(baseRgb, rimColor, ring * 0.85);
    vec3 rgb = mix(nodeRgb, uFogColor, fogFactor * 0.78);
    float alpha = mask * max(vAlpha * twinkle, max(ring * 0.9, halo)) * (1.0 - fogFactor * 0.45);
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(rgb, alpha);
  }
`;

function nodePos(node: GraphNode, mode: DualityMode): [number, number, number] {
  return mode === "leyline"
    ? [node.constellationX, node.constellationY, node.constellationZ]
    : [node.x, node.y, node.z];
}

function nodeRadiusFor(node: GraphNode, boundingRadius: number): number {
  const scaleFactor = Math.max(0.95, boundingRadius / 8.5);
  const base = 0.11 + Math.log1p(node.downstreamCount) * 0.085;
  return Math.min(0.48, Math.max(0.11, base)) * scaleFactor;
}

function writeEdgeSegments(
  graph: LeylineGraph,
  mode: DualityMode,
  positions: Float32Array,
): void {
  const isLead = mode === "lead";
  graph.edges.forEach((edge, i) => {
    const si = graph.nodeIndexById.get(edge.source);
    const ti = graph.nodeIndexById.get(edge.target);
    if (si === undefined || ti === undefined) return;
    const [ax, ay, az] = nodePos(graph.nodes[si]!, mode);
    const [bx, by, bz] = nodePos(graph.nodes[ti]!, mode);
    const base = i * SEGMENTS_PER_EDGE * 6;

    if (isLead) {
      // Orthogonal CAD/schematic elbow segments padded into the 10-segment buffer.
      const mx = (ax + bx) * 0.5;
      const pts: Array<[number, number, number]> = [
        [ax, ay, az],
        [mx, ay, az],
        [mx, by, az],
        [mx, by, bz],
        [bx, by, bz],
      ];
      for (let s = 0; s < SEGMENTS_PER_EDGE; s += 1) {
        const p0 = pts[Math.min(s, 3)]!;
        const p1 = pts[Math.min(s + 1, 4)]!;
        const o = base + s * 6;
        if (s >= 4) {
          positions[o] = bx;
          positions[o + 1] = by;
          positions[o + 2] = bz;
          positions[o + 3] = bx;
          positions[o + 4] = by;
          positions[o + 5] = bz;
        } else {
          positions[o] = p0[0];
          positions[o + 1] = p0[1];
          positions[o + 2] = p0[2];
          positions[o + 3] = p1[0];
          positions[o + 4] = p1[1];
          positions[o + 5] = p1[2];
        }
      }
    } else {
      // Smooth 10-segment curved quadratic constellation arc bowed outward in 3D space.
      const mx = (ax + bx) * 0.5;
      const my = (ay + by) * 0.5;
      const mz = (az + bz) * 0.5;
      const dx = bx - ax;
      const dy = by - ay;
      const dz = bz - az;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const dir = i % 2 === 0 ? 1 : -1;
      const sag = Math.min(2.3, len * 0.2) * dir;
      const cx = mx - (dy / len) * sag;
      const cy = my + (dx / len) * sag;
      const cz = mz + (dz / len) * sag * 0.35;

      let prevX = ax;
      let prevY = ay;
      let prevZ = az;
      for (let s = 1; s <= SEGMENTS_PER_EDGE; s += 1) {
        const t = s / SEGMENTS_PER_EDGE;
        const u = 1 - t;
        const nx = u * u * ax + 2 * u * t * cx + t * t * bx;
        const ny = u * u * ay + 2 * u * t * cy + t * t * by;
        const nz = u * u * az + 2 * u * t * cz + t * t * bz;
        const o = base + (s - 1) * 6;
        positions[o] = prevX;
        positions[o + 1] = prevY;
        positions[o + 2] = prevZ;
        positions[o + 3] = nx;
        positions[o + 4] = ny;
        positions[o + 5] = nz;
        prevX = nx;
        prevY = ny;
        prevZ = nz;
      }
    }
  });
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
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  const { camera, size } = useThree();

  const isLight = siteTheme === "light";
  const isLead = mode === "lead";
  const tokens = useMemo(() => readGraphTokens(mode, siteTheme), [mode, siteTheme]);
  const surfaceHex = tokens.surface;
  const accentHex = tokens.halo;
  const graphRadius = Math.max(4, graph.boundingRadius);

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

  const { linePositions, lineColors } = useMemo(() => {
    const count = graph.edges.length;
    const positions = new Float32Array(count * SEGMENTS_PER_EDGE * 6);
    const colors = new Float32Array(count * SEGMENTS_PER_EDGE * 6);
    writeEdgeSegments(graph, mode, positions);
    return { linePositions: positions, lineColors: colors };
  }, [graph, mode]);

  useEffect(() => {
    const lines = linesRef.current;
    if (!lines) return;
    const posAttr = lines.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (posAttr) {
      writeEdgeSegments(graph, mode, posAttr.array as Float32Array);
      posAttr.needsUpdate = true;
    }
  }, [graph, mode]);

  const { nodeColorArray, nodeAlphaArray, nodeHubArray, nodePhaseArray } = useMemo(() => {
    const count = graph.nodes.length;
    const hubs = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const node = graph.nodes[i]!;
      hubs[i] = node.downstreamCount >= 3 || node.degree >= 5 ? 1 : 0;
      phases[i] = (i * 1.6180339) % (Math.PI * 2);
    }
    return {
      nodeColorArray: new Float32Array(count * 3),
      nodeAlphaArray: new Float32Array(count).fill(1),
      nodeHubArray: hubs,
      nodePhaseArray: phases,
    };
  }, [graph.nodes]);

  const shaderUniforms = useMemo(
    () => ({
      uFogColor: { value: new THREE.Color(surfaceHex) },
      uAccentColor: { value: new THREE.Color(accentHex) },
      uFogNear: { value: fogNear },
      uFogFar: { value: fogFar },
      uIsLight: { value: isLight ? 1 : 0 },
      uIsLead: { value: isLead ? 1 : 0 },
      uTime: { value: 0 },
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
    mat.uniforms.uIsLead!.value = isLead ? 1 : 0;
  }, [surfaceHex, accentHex, fogNear, fogFar, isLight, isLead]);

  useEffect(() => {
    const visualMesh = visualMeshRef.current;
    const hitMesh = hitMeshRef.current;
    if (!visualMesh || !hitMesh) return;

    graph.nodes.forEach((node, i) => {
      const [nx, ny, nz] = nodePos(node, mode);
      NODE_DUMMY.position.set(nx, ny, nz);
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
  }, [graph, graphRadius, mode]);

  useEffect(() => {
    const visualMesh = visualMeshRef.current;
    const lines = linesRef.current;
    if (!visualMesh || !lines) return;

    const dimHex = tokens.dim;
    const linkCol = new THREE.Color(tokens.link);
    const hlCol = new THREE.Color(tokens.highlight);
    const pulseCol = new THREE.Color(tokens.pulse);
    const dimCol = new THREE.Color(tokens.dim);

    graph.nodes.forEach((node, i) => {
      let alpha = 0.92;
      if (chain) {
        if (hoveredIndex === i) {
          if (isLight) SCRATCH_COLOR.copy(hlCol);
          else SCRATCH_COLOR.copy(pulseCol).multiplyScalar(1.45);
          alpha = 1.0;
        } else if (chain.nodeIds.has(node.id)) {
          if (isLight) SCRATCH_COLOR.copy(hlCol);
          else SCRATCH_COLOR.copy(hlCol).multiplyScalar(1.35);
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
      const boost = isLight ? 1 : 1.35;
      graph.edges.forEach((_, i) => {
        const edgeBase = i * SEGMENTS_PER_EDGE * 6;
        let r: number;
        let g: number;
        let b: number;
        if (chain) {
          if (chain.edgeIndices.has(i)) {
            const c = i % 2 === 0 ? hlCol : pulseCol;
            r = c.r * boost;
            g = c.g * boost;
            b = c.b * boost;
          } else {
            r = dimCol.r;
            g = dimCol.g;
            b = dimCol.b;
          }
        } else {
          const factor = isLight ? 0.55 : 0.85;
          r = linkCol.r * factor;
          g = linkCol.g * factor;
          b = linkCol.b * factor;
        }
        for (let s = 0; s < SEGMENTS_PER_EDGE; s += 1) {
          const offset = edgeBase + s * 6;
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
  }, [graph, chain, hoveredIndex, mode, siteTheme, isLight, nodeColorArray, nodeAlphaArray, tokens]);

  const placedCoordsRef = useRef<Array<[number, number, number]>>([]);

  useFrame((state, delta) => {
    const g = rootRef.current;
    if (!g) return;
    if (!orbitRef.current.dragging && hoveredIndex === null) {
      orbitRef.current.yaw += delta * (isLead ? 0.075 : 0.1);
    }
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, orbitRef.current.yaw, isLead ? 10 : 6, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, orbitRef.current.pitch, isLead ? 10 : 6, delta);
    g.updateMatrixWorld();

    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime!.value = state.clock.elapsedTime;
    }

    if (lineMatRef.current) {
      if (hoveredIndex !== null) {
        // Spark pulse on Lead circuits vs glowing ley-light throb on Leyline constellation chains
        const freq = isLead ? 9.5 : 4.2;
        const amp = isLead ? 0.12 : 0.14;
        lineMatRef.current.opacity = 0.76 + Math.sin(state.clock.elapsedTime * freq) * amp;
      } else if (!isLead && !isLight) {
        // Gentle astral pulse along Leyline constellation links
        lineMatRef.current.opacity = 0.27 + Math.sin(state.clock.elapsedTime * 1.6) * 0.05;
      } else {
        lineMatRef.current.opacity = isLight ? 0.34 : 0.28;
      }
    }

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

      const [hx, hy, hz] = nodePos(entry.node, mode);
      SCRATCH_VEC.set(hx, hy, hz).applyMatrix4(g.matrixWorld);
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
            ref={lineMatRef}
            vertexColors
            transparent
            opacity={hoveredIndex !== null ? 0.85 : isLight ? 0.34 : 0.28}
            blending={THREE.NormalBlending}
            toneMapped={false}
          />
        </lineSegments>

        {/* Crisp antialiased billboard nodes (octagonal pads in Lead, stars in Leyline) */}
        <instancedMesh
          ref={visualMeshRef}
          args={[undefined, undefined, graph.nodes.length]}
          frustumCulled={false}
        >
          <planeGeometry args={[2, 2]}>
            <instancedBufferAttribute attach="attributes-aNodeColor" args={[nodeColorArray, 3]} />
            <instancedBufferAttribute attach="attributes-aNodeAlpha" args={[nodeAlphaArray, 1]} />
            <instancedBufferAttribute attach="attributes-aNodeHub" args={[nodeHubArray, 1]} />
            <instancedBufferAttribute attach="attributes-aNodePhase" args={[nodePhaseArray, 1]} />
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
              <Bloom mipmapBlur luminanceThreshold={1.08} intensity={mode === "leyline" ? 0.52 : 0.36} />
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
              className={cn(
                "mode-badge absolute left-0 top-0 whitespace-nowrap border border-rule/80 bg-surface/90 px-2 py-0.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-[2px] transition-opacity duration-150",
                mode === "lead" ? "font-mono uppercase tracking-tight" : "font-display italic",
              )}
            >
              {displayName(entry.node.mod.name)}
            </span>
          ))}
        </div>
      </div>
    </GraphErrorBoundary>
  );
}
