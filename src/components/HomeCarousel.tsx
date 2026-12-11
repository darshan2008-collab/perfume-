"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FRAGRANCES } from "@/data/fragrances";
import { useStore } from "@/store/useStore";

export const HomeCarousel: React.FC = () => {
  const view = useStore((s) => s.view);
  const activeIndex = useStore((s) => s.activeIndex);
  const setActiveIndex = useStore((s) => s.setActiveIndex);
  const selectFragrance = useStore((s) => s.selectFragrance);
  const lang = useStore((s) => s.lang);

  const active = FRAGRANCES[activeIndex];
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [showViewPill, setShowViewPill] = useState(false);

  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);
  const wheelLockRef = useRef(0);

  // Keyboard arrow navigation
  useEffect(() => {
    if (view !== "home") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActiveIndex(activeIndex + 1);
      if (e.key === "ArrowLeft") setActiveIndex(activeIndex - 1);
      if (e.key === "Enter") selectFragrance(active.id);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, activeIndex, active.id, setActiveIndex, selectFragrance]);

  // Update body mood background color smoothly
  useEffect(() => {
    if (view === "home") {
      document.documentElement.style.setProperty("--bg-mood", active.moodBg);
    }
  }, [view, active.moodBg]);

  if (view !== "home") return null;

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) > 18) {
      wheelLockRef.current = now;
      setActiveIndex(activeIndex + (delta > 0 ? 1 : -1));
    }
  };

  return (
    <section
      className="relative w-full h-screen overflow-hidden select-none paper-grain"
      onWheel={handleWheel}
      onPointerDown={(e) => {
        dragStartRef.current = { x: e.clientX, moved: false };
      }}
      onPointerMove={(e) => {
        setCursorPos({ x: e.clientX, y: e.clientY });
        if (!dragStartRef.current) return;
        const dx = e.clientX - dragStartRef.current.x;
        if (Math.abs(dx) > 48) {
          dragStartRef.current.moved = true;
          dragStartRef.current.x = e.clientX;
          setActiveIndex(activeIndex + (dx < 0 ? 1 : -1));
        }
      }}
      onPointerUp={() => {
        dragStartRef.current = null;
      }}
    >
      {/* Floating [VIEW] Cursor Pill */}
      {showViewPill && (
        <div
          className="fixed z-40 pointer-events-none -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-[#2b1416] text-[#eee4da] text-[10px] font-ui font-semibold tracking-[0.22em] uppercase shadow-lg transition-transform duration-100"
          style={{ left: cursorPos.x, top: cursorPos.y }}
        >
          {lang === "TA" ? "பார்க்க" : "VIEW"}
        </div>
      )}

      {/* Top Left Collection Copy + Dash Indicators */}
      <div className="absolute top-28 left-6 sm:left-12 z-20 max-w-xs">
        <p className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#2b1416]/60 mb-2">
          COLLECTION N°1
        </p>
        <h2 className="font-display text-xl sm:text-2xl leading-snug text-[#2b1416]">
          {lang === "TA" ? (
            <>
              இந்தியாவின் ஆறு புகழ்பெற்ற{" "}
              <span className="italic text-[#b3261e]">நறுமணங்கள்.</span>
            </>
          ) : (
            <>
              Six icons distilled from spice, wood{" "}
              <span className="italic text-[#b3261e]">&amp; skin.</span>
            </>
          )}
        </h2>

        {/* 6 Dash Indicators */}
        <div className="flex items-center gap-2 mt-5">
          {FRAGRANCES.map((f, idx) => (
            <button
              key={f.id}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${f.brand} ${f.name}`}
              className={`h-[2.5px] rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-7 bg-[#b3261e]"
                  : "w-3.5 bg-[#2b1416]/25 hover:bg-[#2b1416]/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Top Right Origin & Controls Hint */}
      <div className="hidden sm:block absolute top-28 right-8 sm:right-12 z-20 text-right">
        <p className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#2b1416]/75">
          INDIA — ATELIER
        </p>
        <p className="font-ui text-xs text-[#2b1416]/55 mt-1">
          {lang === "TA"
            ? "ஸ்க்ரோல், இழுக்கவும் அல்லது ← →"
            : "Scroll, drag or use ← →"}
        </p>
      </div>

      {/* Center Interactive Click Zone over the 3D Center Bottle */}
      <button
        onClick={() => {
          if (!dragStartRef.current?.moved) {
            selectFragrance(active.id);
          }
        }}
        onMouseEnter={() => setShowViewPill(true)}
        onMouseLeave={() => setShowViewPill(false)}
        className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 w-56 h-72 z-35 cursor-pointer bg-transparent"
        aria-label={`Inspect ${active.brand} ${active.name}`}
      />

      {/* Star-Shaped Seal at Bottom Center */}
      <div className="absolute left-1/2 bottom-[-155px] sm:bottom-[-130px] -translate-x-1/2 w-[560px] sm:w-[740px] h-[560px] sm:h-[740px] z-10 pointer-events-none flex items-center justify-center">
        {/* Star Seal SVG */}
        <svg
          viewBox="0 0 600 600"
          className="w-full h-full drop-shadow-xl transition-colors duration-700"
        >
          {/* 12-point scalloped star polygon */}
          <path
            d="M300 18 L345 92 L430 56 L432 142 L522 145 L488 228 L568 270 L504 334 L558 408 L474 440 L488 528 L398 518 L374 590 L300 544 L226 590 L202 518 L112 528 L126 440 L42 408 L96 334 L32 270 L112 228 L78 145 L168 142 L170 56 L255 92 Z"
            fill={active.sealColor}
            stroke="#c9a04e"
            strokeWidth="1.5"
          />

          {/* Inner concentric gold rings */}
          <circle
            cx="300"
            cy="300"
            r="205"
            fill="none"
            stroke="#c9a04e"
            strokeWidth="0.9"
            strokeDasharray="3 5"
            opacity="0.7"
          />
          <circle
            cx="300"
            cy="300"
            r="165"
            fill="none"
            stroke="#c9a04e"
            strokeWidth="0.7"
            opacity="0.45"
          />

          {/* Curved Rotating Manifesto Text */}
          <defs>
            <path
              id="sealManifesto"
              d="M 300,300 m -222,0 a 222,222 0 1,1 444,0 a 222,222 0 1,1 -444,0"
            />
            <path
              id="sealNotes"
              d="M 300,300 m -145,0 a 145,145 0 1,1 290,0 a 145,145 0 1,1 -290,0"
            />
          </defs>

          <g className="animate-spin-slow origin-[300px_300px]">
            <text
              fill="#eee4da"
              fontSize="24"
              fontFamily="var(--font-fraunces), Georgia, serif"
              letterSpacing="5"
              opacity="0.92"
            >
              <textPath href="#sealManifesto" startOffset="0%">
                WE REMEMBER · WE DISTILL · WE LINGER · WE DISCOVER ·
              </textPath>
            </text>
          </g>

          <g className="animate-spin-slow-reverse origin-[300px_300px]">
            <text
              fill="#c9a04e"
              fontSize="11"
              fontFamily="var(--font-manrope), sans-serif"
              letterSpacing="4"
              fontWeight="600"
            >
              <textPath href="#sealNotes" startOffset="0%">
                {[
                  ...active.notes.top,
                  ...active.notes.heart,
                  ...active.notes.base,
                ]
                  .join("  ·  ")
                  .toUpperCase()}
              </textPath>
            </text>
          </g>
        </svg>

        {/* Active Fragrance Typography Inside Seal */}
        <div className="absolute top-[33%] left-1/2 -translate-x-1/2 text-center w-[320px] pointer-events-auto">
          <p className="font-ui text-[10px] tracking-[0.28em] uppercase text-[#eee4da]/70 mb-1">
            N° {active.number} / 0{FRAGRANCES.length} · {active.brand}
          </p>
          <h1
            onClick={() => selectFragrance(active.id)}
            className="font-display italic font-bold text-4xl sm:text-5xl text-[#eee4da] leading-none cursor-pointer hover:text-[#c9a04e] transition-colors"
          >
            {active.name}
          </h1>
          <p className="font-ui text-[11px] tracking-[0.22em] uppercase text-[#eee4da]/75 mt-2">
            {lang === "TA" ? active.familyTa : active.family}
          </p>

          {/* Arrow Navigation & Discover CTA */}
          <div className="flex items-center justify-center gap-5 mt-5">
            <button
              onClick={() => setActiveIndex(activeIndex - 1)}
              className="w-8 h-8 rounded-full border border-[#eee4da]/30 text-[#eee4da] flex items-center justify-center hover:bg-[#eee4da] hover:text-[#2b1416] transition-colors cursor-pointer"
              aria-label="Previous fragrance"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => selectFragrance(active.id)}
              className="font-ui text-[10px] font-semibold tracking-[0.24em] uppercase text-[#eee4da] hover:text-[#c9a04e] transition-colors cursor-pointer"
            >
              {lang === "TA" ? "விரிவாகப் பார்க்க" : "CLICK TO DISCOVER"}
            </button>

            <button
              onClick={() => setActiveIndex(activeIndex + 1)}
              className="w-8 h-8 rounded-full border border-[#eee4da]/30 text-[#eee4da] flex items-center justify-center hover:bg-[#eee4da] hover:text-[#2b1416] transition-colors cursor-pointer"
              aria-label="Next fragrance"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
