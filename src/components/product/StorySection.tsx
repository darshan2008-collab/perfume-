"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragrance } from "@/data/fragrances";
import { bottleRegistry } from "@/lib/bottleRegistry";
import { useStore } from "@/store/useStore";
import { scrollTelemetry } from "@/lib/scrollTelemetry";

gsap.registerPlugin(ScrollTrigger);

export const StorySection: React.FC<{ fragrance: Fragrance }> = ({
  fragrance,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bottleRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);

  const lang = useStore((s) => s.lang);

  useEffect(() => {
    const el = bottleRef.current;
    if (!el) return;
    return bottleRegistry.register(
      "hero-story",
      fragrance.id,
      el,
      () => ({
        rotX: 0.08,
        rotY: progressRef.current * Math.PI * 2,
        rotZ: Math.sin(progressRef.current * Math.PI) * 0.12,
        scaleMult: 1.12,
      }),
      20
    );
  }, [fragrance.id]);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const trigger = ScrollTrigger.create({
      trigger: sec,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;

        // Direct GPU transform updates without React re-renders
        wordRefs.current.forEach((span, idx) => {
          if (!span) return;
          const offset = (idx - 3) * (p - 0.45) * 42;
          const rot = (idx - 3) * (p - 0.45) * 6;
          span.style.transform = `translate3d(${offset}px, ${
            Math.abs(offset) * 0.15
          }px, 0) rotate(${rot}deg)`;
        });

        if (marqueeRef.current) {
          const leanDeg = Math.max(-14, Math.min(14, scrollTelemetry.velocity * 0.35));
          marqueeRef.current.style.transform = `skewX(${leanDeg}deg)`;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [fragrance.id]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[120vh] w-full overflow-hidden py-24 px-6 sm:px-12 flex flex-col justify-between bg-[#eee4da] paper-grain"
    >
      {/* Giant Bursting Title Behind the 3D Bottle */}
      <div className="relative z-10 flex flex-col items-center text-center mt-8 pointer-events-none select-none">
        <p className="font-ui text-[10px] font-bold tracking-[0.3em] uppercase text-[#6e1a1e] mb-4">
          {lang === "TA" ? "நறுமணக் கதை" : "THE STORY"}
        </p>

        <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-6 gap-y-2 max-w-5xl">
          {fragrance.storyVerse.map((word, idx) => (
            <span
              key={word + idx}
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className={`font-display text-4xl sm:text-7xl font-black uppercase tracking-tight will-change-transform ${
                idx % 2 === 1 ? "italic text-[#b3261e]" : "text-[#2b1416]"
              }`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Center Bottle Showcase Placeholder (360° turn) */}
      <div className="relative z-20 my-12 flex flex-col items-center justify-center">
        <div
          ref={bottleRef}
          className="w-56 h-72 sm:w-64 sm:h-80 pointer-events-none"
        />
        <p className="font-display italic text-lg sm:text-2xl text-[#2b1416]/85 text-center max-w-xl mt-6">
          “{lang === "TA" ? fragrance.storyTa : fragrance.story}”
        </p>
      </div>

      {/* Velocity-Leaning Marquee */}
      <div
        ref={marqueeRef}
        className="relative z-10 w-[120%] -left-[10%] py-5 border-y border-[#2b1416]/15 overflow-hidden will-change-transform"
      >
        <div className="flex whitespace-nowrap gap-10">
          <div className="flex items-center gap-8 font-display italic text-2xl sm:text-3xl text-[#6e1a1e]">
            {Array.from({ length: 6 }).map((_, i) => (
              <React.Fragment key={i}>
                <span>{fragrance.brand}</span>
                <span className="text-[#c9a04e] not-italic text-sm">✦</span>
                <span className="text-[#2b1416] not-italic font-ui font-bold uppercase tracking-widest text-base">
                  {fragrance.name}
                </span>
                <span className="text-[#c9a04e] not-italic text-sm">✦</span>
                <span>{fragrance.origin}</span>
                <span className="text-[#c9a04e] not-italic text-sm">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
