"use client";

import React, { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { FRAGRANCES, Fragrance } from "@/data/fragrances";
import { useStore } from "@/store/useStore";
import { ProceduralBottle } from "./ProceduralBottle";
import { bottleRegistry } from "@/lib/bottleRegistry";

interface CarouselBottleProps {
  fragrance: Fragrance;
  index: number;
  continuousIndexRef: React.MutableRefObject<number>;
  fallAwayRef: React.MutableRefObject<number>;
}

const CarouselBottle: React.FC<CarouselBottleProps> = ({
  fragrance,
  index,
  continuousIndexRef,
  fallAwayRef,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const view = useStore((s) => s.view);
  const selectedId = useStore((s) => s.selectedId);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    if (view === "product" && fallAwayRef.current > 0.98) {
      g.visible = false;
      return;
    }

    const total = FRAGRANCES.length;
    let d = index - continuousIndexRef.current;
    // Wrap shortest distance around the ring
    while (d > total / 2) d -= total;
    while (d < -total / 2) d += total;

    const isSelected = fragrance.id === selectedId;
    const fall = view === "product" && !isSelected ? fallAwayRef.current : 0;

    // Diagonal bottom-left -> top-right arc
    const spacingX = Math.min(viewport.width * 0.25, 2.85);
    const riseY = Math.min(viewport.height * 0.14, 1.05);
    const x = d * spacingX;
    const bow = -0.14 * d * d;
    const y = d * riseY + bow - fall * 8.5 + 0.15;
    const z = -Math.abs(d) * 1.45;

    const baseScale = Math.min(viewport.width * 0.095, 1.05);
    const distScale = Math.max(0.45, 1 - Math.abs(d) * 0.2);
    const targetScale =
      baseScale * distScale * (isSelected && view === "product" ? 0 : 1);

    g.visible = Math.abs(d) < 2.9 && targetScale > 0.02;
    g.position.set(x, y, z);
    g.scale.setScalar(
      THREE.MathUtils.lerp(g.scale.x || targetScale, targetScale, Math.min(1, delta * 12))
    );

    const t = state.clock.elapsedTime;
    const idleSway = Math.sin(t * 1.4 + index) * 0.05;
    g.rotation.y = -d * 0.35 + idleSway;
    g.rotation.z = -d * 0.04;
    g.rotation.x = 0.05;
  });

  return (
    <group ref={groupRef}>
      <ProceduralBottle key={fragrance.id} fragrance={fragrance} />
    </group>
  );
};

const TravelingHeroBottle: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport, size } = useThree();
  const view = useStore((s) => s.view);
  const selectedId = useStore((s) => s.selectedId);
  const fragrance =
    FRAGRANCES.find((f) => f.id === selectedId) || FRAGRANCES[0];

  // Smooth state
  const posRef = useRef(new THREE.Vector3(0, 0.15, 0));
  const rotRef = useRef(new THREE.Euler(0.05, 0, 0));
  const scaleRef = useRef(1);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    if (view !== "product") {
      g.visible = false;
      // Keep synced with carousel center pose so hand-off has zero jump
      const baseScale = Math.min(viewport.width * 0.095, 1.05);
      posRef.current.set(0, 0.15, 0);
      scaleRef.current = baseScale;
      rotRef.current.set(0.05, 0, 0);
      g.position.copy(posRef.current);
      g.scale.setScalar(scaleRef.current);
      g.rotation.copy(rotRef.current);
      return;
    }

    g.visible = true;
    const visible = bottleRegistry
      .getVisibleItems()
      .filter((item) => item.key.startsWith("hero-"))
      .sort((a, b) => b.priority - a.priority);

    if (visible.length === 0) {
      // Smoothly exit upward when scrolled into Worn & Wanted / Footer CTA
      const exitY = viewport.height * 0.85;
      posRef.current.lerp(new THREE.Vector3(0, exitY, 0.2), Math.min(1, delta * 8));
      g.position.copy(posRef.current);
      if (posRef.current.y > viewport.height * 0.68) {
        g.visible = false;
      }
      return;
    }

    // Pick the placeholder closest to the vertical center of the viewport
    const vh = size.height;
    let best = visible[0];
    let bestDist = Infinity;

    for (const item of visible) {
      const rect = item.element.getBoundingClientRect();
      const cy = rect.top + rect.height / 2;
      const dist = Math.abs(cy - vh * 0.5);
      if (dist < bestDist) {
        bestDist = dist;
        best = item;
      }
    }

    const rect = best.element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // Screen to world conversion (orthographic-like projection at z=0)
    const ndcX = (cx / size.width) * 2 - 1;
    const ndcY = -(cy / size.height) * 2 + 1;
    const worldX = ndcX * (viewport.width / 2);
    const worldY = ndcY * (viewport.height / 2);

    const pose = best.getPose();
    const targetScale =
      (rect.height / size.height) *
      viewport.height *
      0.56 *
      (pose.scaleMult ?? 1);

    const lerpFactor = Math.min(1, delta * 9);
    posRef.current.lerp(
      new THREE.Vector3(worldX, worldY + (pose.offsetY ?? 0), 0.2),
      lerpFactor
    );
    scaleRef.current = THREE.MathUtils.lerp(
      scaleRef.current,
      Math.max(0.25, targetScale),
      lerpFactor
    );

    const t = state.clock.elapsedTime;
    const targetRotX = pose.rotX ?? 0.05;
    const targetRotY = (pose.rotY ?? 0) + Math.sin(t * 1.1) * 0.04;
    const targetRotZ = pose.rotZ ?? 0;

    rotRef.current.x = THREE.MathUtils.lerp(rotRef.current.x, targetRotX, lerpFactor);
    rotRef.current.y = THREE.MathUtils.lerp(rotRef.current.y, targetRotY, lerpFactor);
    rotRef.current.z = THREE.MathUtils.lerp(rotRef.current.z, targetRotZ, lerpFactor);

    g.position.copy(posRef.current);
    g.scale.setScalar(scaleRef.current);
    g.rotation.copy(rotRef.current);
  });

  return (
    <group ref={groupRef}>
      <ProceduralBottle key={fragrance.id} fragrance={fragrance} />
    </group>
  );
};

const ArcSecondaryBottles: React.FC = () => {
  const view = useStore((s) => s.view);
  const selectedId = useStore((s) => s.selectedId);
  const { viewport, size } = useThree();
  const refs = useRef<Record<string, THREE.Group | null>>({});

  useFrame((_, delta) => {
    if (view !== "product") {
      Object.values(refs.current).forEach((g) => {
        if (g) g.visible = false;
      });
      return;
    }

    const visibleItems = bottleRegistry
      .getVisibleItems()
      .filter((i) => i.key.startsWith("arc-"));

    const visibleMap = new Map(visibleItems.map((i) => [i.fragranceId, i]));

    for (const f of FRAGRANCES) {
      if (f.id === selectedId) continue;
      const g = refs.current[f.id];
      if (!g) continue;

      const item = visibleMap.get(f.id);
      if (!item) {
        g.visible = false;
        continue;
      }

      const rect = item.element.getBoundingClientRect();
      if (
        rect.right < -80 ||
        rect.left > size.width + 80 ||
        rect.bottom < -80 ||
        rect.top > size.height + 80
      ) {
        g.visible = false;
        continue;
      }

      g.visible = true;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const ndcX = (cx / size.width) * 2 - 1;
      const ndcY = -(cy / size.height) * 2 + 1;
      const worldX = ndcX * (viewport.width / 2);
      const worldY = ndcY * (viewport.height / 2);
      const pose = item.getPose();

      const targetScale =
        (rect.height / size.height) * viewport.height * 0.54 * (pose.scaleMult ?? 1);

      g.position.set(worldX, worldY, -0.2);
      g.scale.setScalar(
        THREE.MathUtils.lerp(g.scale.x || targetScale, targetScale, Math.min(1, delta * 14))
      );
      g.rotation.set(pose.rotX ?? 0.05, pose.rotY ?? 0.25, pose.rotZ ?? 0);
    }
  });

  return (
    <>
      {FRAGRANCES.map((f) =>
        f.id === selectedId ? null : (
          <group
            key={f.id}
            ref={(el) => {
              refs.current[f.id] = el;
            }}
            visible={false}
          >
            <ProceduralBottle fragrance={f} />
          </group>
        )
      )}
    </>
  );
};

const SceneContent: React.FC = () => {
  const activeIndex = useStore((s) => s.activeIndex);
  const view = useStore((s) => s.view);
  const continuousIndexRef = useRef(activeIndex);
  const fallAwayRef = useRef(0);

  useFrame((_, delta) => {
    // Smoothly interpolate carousel index (shortest path)
    const total = FRAGRANCES.length;
    let diff = activeIndex - continuousIndexRef.current;
    while (diff > total / 2) diff -= total;
    while (diff < -total / 2) diff += total;
    continuousIndexRef.current += diff * Math.min(1, delta * 7.5);

    // Fall-away tween for non-selected bottles
    const targetFall = view === "product" ? 1 : 0;
    fallAwayRef.current = THREE.MathUtils.lerp(
      fallAwayRef.current,
      targetFall,
      Math.min(1, delta * 5.5)
    );
  });

  return (
    <>
      <ambientLight intensity={0.85} color="#fff7ee" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.9}
        color="#fff3e0"
        castShadow
      />
      <directionalLight position={[-5, 2, -4]} intensity={0.75} color="#eed8c9" />
      <pointLight position={[0, -2, 3]} intensity={0.8} color="#c9a04e" />

      {/* Studio lightformers for realistic glass reflections without external HDRI fetch */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={3.5}
            color="#fff9f0"
            scale={6}
            position={[0, 5, -5]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#f5e3d0"
            scale={[10, 4, 1]}
            position={[-6, 2, 2]}
          />
          <Lightformer
            form="rect"
            intensity={2}
            color="#d9b88c"
            scale={[8, 3, 1]}
            position={[6, -1, 2]}
          />
        </group>
      </Environment>

      {/* Home Carousel Bottles */}
      {FRAGRANCES.map((fragrance, idx) => (
        <CarouselBottle
          key={fragrance.id}
          fragrance={fragrance}
          index={idx}
          continuousIndexRef={continuousIndexRef}
          fallAwayRef={fallAwayRef}
        />
      ))}

      {/* Single Traveling Hero Bottle */}
      <TravelingHeroBottle />

      {/* Secondary bottles inside "Other Scents" arc */}
      <ArcSecondaryBottles />

      {view === "home" && (
        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.26}
          scale={10}
          blur={2.4}
          far={4}
          frames={1}
          resolution={256}
          color="#2b1416"
        />
      )}
    </>
  );
};

export const SharedCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-30 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
};
