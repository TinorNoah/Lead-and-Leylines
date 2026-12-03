"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, type ReactNode, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { getCategoryTheme, type ParticlePreset } from "@/lib/categoryThemes";
import type { DualityMode, SiteTheme } from "@/lib/preferences";
import type { CarouselItem } from "./CategoryCarouselFallback";

type Props = {
  items: CarouselItem[];
  selectedCategory: string;
  mode: DualityMode;
  siteTheme: SiteTheme;
  active: boolean;
  onSelect: (slug: string) => void;
};

class WebGLErrorBoundary extends Component<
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

function makePlaqueTexture(
  item: CarouselItem,
  selected: boolean,
  accent: string,
  siteTheme: SiteTheme,
  presetLabel: string,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 440;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const dark = siteTheme === "dark";
    // Bright, readable Sanzo Wada surfaces (avoid near-black muddy slabs).
    ctx.fillStyle = selected
      ? dark
        ? "#2a3c46"
        : "#ecebe2"
      : dark
        ? "#212f37"
        : "#f7f8f5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle horizontal drafting hairline inside card
    ctx.strokeStyle = dark ? "rgba(232,236,233,0.06)" : "rgba(17,30,38,0.06)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, 344);
    ctx.lineTo(canvas.width - 44, 344);
    ctx.stroke();

    // Top accent bar
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, canvas.width, 18);

    // Outer frame
    ctx.strokeStyle = selected ? accent : dark ? "#425862" : "#b8c2bc";
    ctx.lineWidth = selected ? 10 : 5;
    ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);

    // Corner rivets / rune ticks
    ctx.fillStyle = selected ? accent : dark ? "#68838f" : "#9ba8ae";
    for (const [cx, cy] of [
      [28, 42],
      [canvas.width - 28, 42],
      [28, canvas.height - 28],
      [canvas.width - 28, canvas.height - 28],
    ]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mod count pill
    const countText = `${item.count} mods`;
    ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
    const pillW = ctx.measureText(countText).width + 32;
    ctx.fillStyle = dark ? "rgba(18, 25, 29, 0.72)" : "rgba(17, 30, 38, 0.08)";
    ctx.fillRect(46, 56, pillW, 44);
    ctx.strokeStyle = dark ? "#425862" : "#cbd2cc";
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 56, pillW, 44);
    ctx.fillStyle = dark ? "#d8e2e6" : "#34454c";
    ctx.fillText(countText, 62, 86);

    // Category title (wrap up to 2 bold serif lines)
    ctx.fillStyle = dark ? "#f3f6f4" : "#111e26";
    ctx.font = "600 48px Georgia, serif";
    const words = item.title.split(/\s+/);
    const lines: string[] = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > canvas.width - 96 && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    lines.slice(0, 2).forEach((line, idx) => {
      ctx.fillText(line, 46, 178 + idx * 58);
    });

    // Bottom theme label
    ctx.fillStyle = selected ? accent : dark ? "#b4c3ca" : "#4e5e66";
    ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(presetLabel.toUpperCase(), 46, 396);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const PARTICLE_DUMMY = new THREE.Object3D();

function AmbientParticles({
  preset,
  accent,
  secondary,
}: {
  preset: ParticlePreset;
  accent: string;
  secondary: string;
}) {
  const { viewport } = useThree();
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 130;

  const seeds = useMemo(() => {
    const list: Array<{
      nx: number;
      ny: number;
      z: number;
      speed: number;
      phase: number;
      scale: number;
    }> = [];
    for (let i = 0; i < count; i += 1) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin((i + 37) * 78.233) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin((i + 91) * 39.425) * 43758.5453;
      const r3 = s3 - Math.floor(s3);
      list.push({
        nx: r1 - 0.5,
        ny: r2 - 0.5,
        z: -1.1 - r3 * 3.8,
        speed: 0.45 + r2 * 0.9,
        phase: r1 * Math.PI * 2,
        scale: 0.042 + r3 * 0.055,
      });
    }
    return list;
  }, []);

  const geometry = useMemo(() => {
    switch (preset) {
      case "nether-embers":
      case "end-particles":
        return new THREE.OctahedronGeometry(1, 0);
      case "magic-runes":
        return new THREE.TetrahedronGeometry(1, 0);
      case "weapons-casings":
        return new THREE.CylinderGeometry(0.45, 0.45, 1.8, 6);
      case "create-cogs":
        return new THREE.TorusGeometry(0.85, 0.28, 6, 8);
      default:
        return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [preset]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const c1 = new THREE.Color(accent);
    const c2 = new THREE.Color(secondary);
    for (let i = 0; i < count; i += 1) {
      mesh.setColorAt(i, i % 3 === 0 ? c2 : c1);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [accent, secondary]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();
    const spanX = viewport.width * 1.18;
    const spanY = viewport.height * 1.15;

    for (let i = 0; i < count; i += 1) {
      const s = seeds[i]!;
      let x = s.nx * spanX;
      let y = s.ny * spanY;
      const z = s.z;
      let rx = t * 0.6 + s.phase;
      let ry = t * 0.8 + s.phase;
      let sc = s.scale;

      if (preset === "nether-embers") {
        y = (((y + spanY * 0.5 + t * s.speed * 0.75) % spanY) + spanY) % spanY - spanY * 0.5;
        x += Math.sin(t * 1.4 + s.phase) * 0.45;
        sc *= 0.8 + 0.3 * Math.sin(t * 5 + s.phase);
      } else if (preset === "end-particles") {
        x += Math.cos(t * 0.4 + s.phase) * 0.55;
        y += Math.sin(t * 0.7 + s.phase) * 0.45;
        sc *= 0.65 + 0.45 * Math.abs(Math.sin(t * 2.1 + s.phase));
      } else if (preset === "magic-runes") {
        x += Math.cos(t * 0.55 + s.phase) * 0.65;
        y += Math.sin(t * 0.9 + s.phase) * 0.4;
        ry = t * 1.4 + s.phase;
      } else if (preset === "weapons-casings") {
        y = (((y - t * s.speed * 0.65 + spanY * 0.5) % spanY) + spanY) % spanY - spanY * 0.5;
        rx = t * 2.2 + s.phase;
        ry = t * 1.7 + s.phase;
      } else if (preset === "create-cogs") {
        rx = 0.25;
        ry = 0.15;
        PARTICLE_DUMMY.rotation.z = t * (i % 2 === 0 ? 1.1 : -1.1) * s.speed;
      } else {
        y += Math.sin(t * 0.5 * s.speed + s.phase) * 0.35;
        x += Math.cos(t * 0.35 + s.phase) * 0.35;
      }

      PARTICLE_DUMMY.position.set(x, y, z);
      if (preset !== "create-cogs") {
        PARTICLE_DUMMY.rotation.set(rx, ry, 0);
      }
      PARTICLE_DUMMY.scale.setScalar(sc);
      PARTICLE_DUMMY.updateMatrix();
      mesh.setMatrixAt(i, PARTICLE_DUMMY.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial
        roughness={0.35}
        metalness={preset === "weapons-casings" || preset === "create-cogs" ? 0.7 : 0.2}
        emissive={accent}
        emissiveIntensity={preset === "nether-embers" || preset === "magic-runes" || preset === "end-particles" ? 0.5 : 0.18}
      />
    </instancedMesh>
  );
}

function Plaque({
  item,
  index,
  selected,
  mode,
  siteTheme,
  plaqueW,
  plaqueH,
  spacing,
  visibleRadius,
  scrollPosRef,
  onSelect,
}: {
  item: CarouselItem;
  index: number;
  selected: boolean;
  mode: DualityMode;
  siteTheme: SiteTheme;
  plaqueW: number;
  plaqueH: number;
  spacing: number;
  visibleRadius: number;
  scrollPosRef: React.MutableRefObject<number>;
  onSelect: (slug: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const theme = getCategoryTheme(item.slug, mode);

  const texture = useMemo(
    () => makePlaqueTexture(item, selected, theme.accent, siteTheme, theme.label),
    [item, selected, theme.accent, siteTheme, theme.label],
  );

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useFrame(() => {
    const g = groupRef.current;
    if (!g) return;
    const offset = index - scrollPosRef.current;
    const visible = Math.abs(offset) <= visibleRadius;
    g.visible = visible;
    if (!visible) return;

    const x = offset * spacing + Math.sign(offset) * (plaqueW * 0.14);
    const z = -Math.abs(offset) * 0.18 + (selected ? 0.22 : 0);
    const rotY = -offset * 0.08;
    const scale = selected ? 1.04 : Math.max(0.82, 0.96 - Math.abs(offset) * 0.05);

    g.position.set(x, selected ? 0.04 : -0.02, z);
    g.rotation.set(0, rotY, 0);
    g.scale.setScalar(scale);
  });

  const faceTint = selected ? "#ffffff" : siteTheme === "dark" ? "#c2ccd2" : "#e3e7e3";
  const bevelColor = selected ? theme.accent : siteTheme === "dark" ? "#3b4f5a" : "#b8c2bc";

  return (
    <group
      ref={groupRef}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(item.slug);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      {/* Metallic backing bevel */}
      <mesh position={[0, 0, -0.015]}>
        <boxGeometry args={[plaqueW + 0.07, plaqueH + 0.07, 0.08]} />
        <meshStandardMaterial
          color={bevelColor}
          roughness={0.42}
          metalness={mode === "lead" ? 0.55 : 0.22}
        />
      </mesh>
      {/* Crisp unlit face texture */}
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[plaqueW, plaqueH]} />
        <meshBasicMaterial map={texture} color={faceTint} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CarouselRig({
  items,
  selectedIndex,
  dragOffsetRef,
  mode,
  siteTheme,
  selectedCategory,
  onSelect,
}: {
  items: CarouselItem[];
  selectedIndex: number;
  dragOffsetRef: React.MutableRefObject<number>;
  mode: DualityMode;
  siteTheme: SiteTheme;
  selectedCategory: string;
  onSelect: (slug: string) => void;
}) {
  const { viewport } = useThree();
  const scrollPosRef = useRef(selectedIndex);
  const theme = getCategoryTheme(selectedCategory, mode);

  const plaqueH = Math.min(2.0, viewport.height * 0.64);
  const plaqueW = plaqueH * 1.52;
  const spacing = plaqueW * 1.15;
  const visibleRadius = Math.ceil(viewport.width / Math.max(0.5, spacing) / 2) + 2;

  useFrame((_, delta) => {
    const target = Math.max(0, Math.min(items.length - 1, selectedIndex + dragOffsetRef.current));
    scrollPosRef.current = THREE.MathUtils.damp(scrollPosRef.current, target, 8, delta);
  });

  return (
    <>
      <ambientLight intensity={siteTheme === "dark" ? 1.1 : 1.35} />
      <directionalLight position={[4, 5, 6]} intensity={1.15} color="#fff7e6" />
      <pointLight position={[-4, 2, 4]} intensity={0.95} color={theme.accent} />

      <AmbientParticles
        preset={theme.preset}
        accent={theme.accent}
        secondary={theme.secondary}
      />

      <group>
        {items.map((item, idx) => (
          <Plaque
            key={item.slug || "__all"}
            item={item}
            index={idx}
            selected={item.slug === selectedCategory}
            mode={mode}
            siteTheme={siteTheme}
            plaqueW={plaqueW}
            plaqueH={plaqueH}
            spacing={spacing}
            visibleRadius={visibleRadius}
            scrollPosRef={scrollPosRef}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}

export function CategoryCarousel3D({
  items,
  selectedCategory,
  mode,
  siteTheme,
  active,
  onSelect,
}: Props) {
  const selectedIndex = Math.max(
    0,
    items.findIndex((i) => i.slug === selectedCategory),
  );
  const dragOffsetRef = useRef(0);
  const dragStateRef = useRef<{ down: boolean; startX: number; moved: boolean }>({
    down: false,
    startX: 0,
    moved: false,
  });

  useEffect(() => {
    dragOffsetRef.current = 0;
    return () => {
      document.body.style.cursor = "";
    };
  }, [selectedCategory]);

  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        className="h-[132px] w-full cursor-grab select-none touch-pan-y active:cursor-grabbing md:h-[210px]"
        onPointerDown={(e) => {
          dragStateRef.current = { down: true, startX: e.clientX, moved: false };
        }}
        onPointerMove={(e) => {
          if (!dragStateRef.current.down) return;
          const dx = e.clientX - dragStateRef.current.startX;
          if (Math.abs(dx) > 6) dragStateRef.current.moved = true;
          dragOffsetRef.current = -dx / 180;
        }}
        onPointerUp={() => {
          if (dragStateRef.current.down && dragStateRef.current.moved) {
            const nextIdx = Math.max(
              0,
              Math.min(items.length - 1, Math.round(selectedIndex + dragOffsetRef.current)),
            );
            const target = items[nextIdx];
            if (target && target.slug !== selectedCategory) {
              onSelect(target.slug);
            }
          }
          dragStateRef.current.down = false;
          dragOffsetRef.current = 0;
        }}
        onPointerLeave={() => {
          dragStateRef.current.down = false;
          dragOffsetRef.current = 0;
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0.04, 4.9], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <CarouselRig
            items={items}
            selectedIndex={selectedIndex}
            dragOffsetRef={dragOffsetRef}
            mode={mode}
            siteTheme={siteTheme}
            selectedCategory={selectedCategory}
            onSelect={onSelect}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
