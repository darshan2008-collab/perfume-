"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragrance } from "@/data/fragrances";
import { bottleRegistry } from "@/lib/bottleRegistry";

gsap.registerPlugin(ScrollTrigger);

export const WordTunnel: React.FC<{ fragrance: Fragrance }> = ({
  fragrance,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bottleRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const el = bottleRef.current;
    if (!el) return;
    return bottleRegistry.register(
      "hero-tunnel",
      fragrance.id,
      el,
      () => ({
        rotX: 0.1,
        rotY: progressRef.current * Math.PI * 1.5,
        rotZ: Math.sin(progressRef.current * Math.PI * 2) * 0.08,
        scaleMult: 1.08,
      }),
      35
    );
  }, [fragrance.id]);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const total = fragrance.tunnelWords.length;

    const trigger = ScrollTrigger.create({
      trigger: sec,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;

        // Direct GPU transforms without React state updates
        wordRefs.current.forEach((span, idx) => {
          if (!span) return;
          const baseDepth = (idx / total + p * 1.4) % 1;
          const scale = 0.35 + baseDepth * 2.4;
          const angle = idx * 1.15;
          const radius = 90 + baseDepth * 340;
          const tx = Math.cos(angle) * radius;
          const ty = Math.sin(angle) * (radius * 0.55);
          const opacity =
            baseDepth < 0.15
              ? baseDepth * 6
              : baseDepth > 0.85
              ? (1 - baseDepth) * 6
              : 1;

          span.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
          span.style.opacity = String(Math.max(0, Math.min(1, opacity)));
        });

        if (counterRef.current) {
          const c = String(Math.min(100, Math.max(1, Math.round(p * 100)))).padStart(
            3,
            "0"
          );
          counterRef.current.textContent = c;
        }
      },
    });

    return () => trigger.kill();
  }, [fragrance.id, fragrance.tunnelWords.length]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[140vh] w-full overflow-hidden bg-[#f4ebe2] flex items-center justify-center py-24"
    >
      {/* Concentric Tunnel Rings */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        {Array.from({ length: 7 }).map((_, i) => {
          const size = 240 + i * 190;
          return (
            <div
              key={i}
              className="absolute rounded-full border border-[#6e1a1e]/10"
              style={{ width: size, height: size }}
            />
          );
        })}
      </div>

      {/* 3D Flying Words */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {fragrance.tunnelWords.map((word, idx) => (
          <span
            key={word + idx}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            className={`absolute font-ui font-black uppercase tracking-tight will-change-transform ${
              idx % 2 === 0 ? "text-[#6e1a1e]" : "text-[#b3261e]/85"
            }`}
            style={{
              fontSize: "clamp(1.6rem, 4.5vw, 4.5rem)",
            }}
          >
            {word}
          </span>
        ))}
      </div>

      {/* Center Bottle Placeholder (renders above all tunnel words!) */}
      <div
        ref={bottleRef}
        className="relative z-20 w-56 h-72 sm:w-64 sm:h-80 pointer-events-none"
      />

      {/* Bottom Corner Telemetry */}
      <div className="absolute bottom-8 left-6 sm:left-12 right-6 sm:right-12 flex items-center justify-between z-20">
        <span className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#6e1a1e]">
          INTO THE SCENT — KEEP SCROLLING
        </span>
        <span className="font-display text-2xl sm:text-3xl text-[#6e1a1e]">
          <span ref={counterRef}>001</span>{" "}
          <span className="text-sm font-ui text-[#2b1416]/50">/ 100</span>
        </span>
      </div>
    </section>
  );
};
