"use client";

import React, { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { Fragrance, CAMPAIGN_PHOTOS, FRAGRANCES } from "@/data/fragrances";
import { bottleRegistry } from "@/lib/bottleRegistry";
import { useStore } from "@/store/useStore";

interface ProductHeroProps {
  fragrance: Fragrance;
}

export const ProductHero: React.FC<ProductHeroProps> = ({ fragrance }) => {
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const goHome = useStore((s) => s.goHome);
  const addToCart = useStore((s) => s.addToCart);
  const lang = useStore((s) => s.lang);

  useEffect(() => {
    const el = placeholderRef.current;
    if (!el) return;
    return bottleRegistry.register(
      "hero-plinth",
      fragrance.id,
      el,
      () => ({
        rotX: 0.04,
        rotY: -0.18,
        rotZ: 0,
        scaleMult: 1.05,
      }),
      10
    );
  }, [fragrance.id]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden pt-24 pb-16 px-6 sm:px-12 flex flex-col justify-between bg-gradient-to-b from-[#f3e6d8] via-[#ecdbc9] to-[#e6d2be]">
      {/* Sunlit Plaster Wall Swaying Leaf Shadows */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-20 mix-blend-multiply"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 800"
          className="w-[120%] h-[120%] -left-[10%] -top-[10%] absolute animate-leaf-sway blur-[6px]"
        >
          <g fill="#5c3d2e">
            <ellipse cx="180" cy="140" rx="110" ry="38" transform="rotate(-24 180 140)" />
            <ellipse cx="320" cy="210" rx="130" ry="42" transform="rotate(-12 320 210)" />
            <ellipse cx="110" cy="290" rx="95" ry="32" transform="rotate(-38 110 290)" />
            <ellipse cx="980" cy="150" rx="125" ry="40" transform="rotate(28 980 150)" />
            <ellipse cx="1090" cy="290" rx="140" ry="45" transform="rotate(15 1090 290)" />
            <ellipse cx="920" cy="360" rx="110" ry="35" transform="rotate(35 920 360)" />
          </g>
        </svg>
      </div>

      {/* Back to Collection button */}
      <div className="relative z-40 mb-4 pt-2">
        <button
          type="button"
          onClick={() => goHome()}
          className="inline-flex items-center gap-2 px-3.5 py-2 -ml-3.5 rounded-full text-[11px] font-ui font-semibold tracking-[0.22em] uppercase text-[#2b1416]/75 hover:text-[#b3261e] hover:bg-[#2b1416]/5 active:scale-95 transition-all cursor-pointer touch-manipulation"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {lang === "TA" ? "தொகுப்பிற்குத் திரும்பு" : "ALL SCENTS"}
        </button>
      </div>

      {/* Main Grid: Left Editorial Lockup | Center Bottle Plinth | Right Polaroids */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        {/* Left Editorial Lockup */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <div className="flex items-baseline gap-3">
            <h1 className="font-ui font-black text-5xl sm:text-7xl tracking-tight text-[#6e1a1e] uppercase leading-none">
              {fragrance.brand}
            </h1>
            <span className="font-ui text-xs font-semibold tracking-[0.2em] text-[#2b1416]/60">
              N°{fragrance.number}
            </span>
          </div>

          <h2 className="font-display italic font-bold text-5xl sm:text-7xl text-[#b3261e] leading-[0.95] mt-1 self-end lg:self-auto lg:ml-12">
            {fragrance.name}
          </h2>

          <div className="flex items-center gap-3 mt-7">
            <span className="w-8 h-[1px] bg-[#2b1416]/40" />
            <span className="font-ui text-[11px] font-bold tracking-[0.24em] uppercase text-[#2b1416]/80">
              {lang === "TA" ? fragrance.familyTa : fragrance.family}
            </span>
          </div>

          <p className="font-display italic text-xl sm:text-2xl text-[#2b1416] mt-4">
            {lang === "TA" ? fragrance.taglineTa : fragrance.tagline}
          </p>

          <p className="font-ui text-sm text-[#2b1416]/75 leading-relaxed max-w-md mt-2">
            {lang === "TA" ? fragrance.storyTa : fragrance.story}
          </p>

          {/* Stamp + Origin */}
          <div className="flex items-center gap-4 mt-7">
            <div className="w-14 h-14 rounded-full border border-dashed border-[#6e1a1e]/50 flex items-center justify-center relative animate-spin-slow">
              <div className="w-7 h-7 rounded-full bg-[#6e1a1e] text-[#eee4da] text-[10px] font-bold flex items-center justify-center">
                {fragrance.number}
              </div>
            </div>
            <div>
              <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-[#2b1416]/60">
                COMPOSED IN
              </p>
              <p className="font-display text-lg text-[#2b1416]">
                {fragrance.origin.split("—")[0]} —{" "}
                <span className="italic text-[#b3261e]">
                  {fragrance.origin.split("—")[1]}
                </span>
              </p>
              <p className="font-ui text-xs text-[#2b1416]/65">
                {fragrance.notes.top[0]} + {fragrance.notes.heart[0]} +{" "}
                {fragrance.notes.base[0]}
              </p>
            </div>
          </div>

          {/* Add to Bag CTA */}
          <div className="mt-7 flex items-center gap-4">
            <button
              onClick={() => addToCart(fragrance)}
              className="px-7 py-3.5 rounded-full bg-[#6e1a1e] text-[#eee4da] font-ui text-xs font-bold tracking-[0.22em] uppercase hover:bg-[#b3261e] transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              {lang === "TA"
                ? `பையில் சேர் — ₹${fragrance.price}`
                : `ADD TO BAG — ₹${fragrance.price}`}
            </button>
            <span className="font-ui text-xs text-[#2b1416]/65">
              {fragrance.size}
            </span>
          </div>
        </div>

        {/* Center: Bottle Placeholder + Travertine Plinth */}
        <div className="lg:col-span-4 relative flex flex-col items-center justify-end min-h-[400px] sm:min-h-[480px]">
          {/* 3D Bottle Target Placeholder */}
          <div
            ref={placeholderRef}
            className="w-56 h-72 sm:w-64 sm:h-80 relative z-20 pointer-events-none"
          />

          {/* Travertine Plinth + Botanical Still Life */}
          <div className="relative w-full max-w-md -mt-12 z-10 pointer-events-none flex flex-col items-center">
            {/* Warm under-glow */}
            <div className="w-40 h-5 rounded-full bg-[#e69b45]/45 blur-md -mb-2" />

            {/* Decorative Botanical Leaves & White Jasmine Flower */}
            <svg
              viewBox="0 0 420 120"
              className="w-full h-24 -mb-6 drop-shadow-md"
              aria-hidden="true"
            >
              {/* Left dried leaves */}
              <path
                d="M90 88 C65 60, 85 28, 125 48 C130 68, 110 88, 90 88 Z"
                fill="#7f3b22"
                stroke="#4d2111"
                strokeWidth="1"
              />
              <path
                d="M125 94 C112 72, 132 52, 158 68 C154 86, 138 96, 125 94 Z"
                fill="#9c5030"
              />
              {/* Right dried leaves */}
              <path
                d="M310 90 C338 56, 326 22, 282 46 C276 68, 294 88, 310 90 Z"
                fill="#8a4226"
                stroke="#4d2111"
                strokeWidth="1"
              />
              {/* Cloves */}
              <line x1="168" y1="98" x2="184" y2="92" stroke="#3b1b12" strokeWidth="3" strokeLinecap="round" />
              <line x1="242" y1="96" x2="260" y2="100" stroke="#3b1b12" strokeWidth="3" strokeLinecap="round" />
              {/* White Jasmine / Gardenia */}
              <g transform="translate(245, 76)">
                <circle cx="0" cy="-12" r="9" fill="#fbf7f2" />
                <circle cx="11" cy="-3" r="9" fill="#f7f0e8" />
                <circle cx="7" cy="10" r="9" fill="#fbf7f2" />
                <circle cx="-7" cy="10" r="9" fill="#f7f0e8" />
                <circle cx="-11" cy="-3" r="9" fill="#fbf7f2" />
                <circle cx="0" cy="0" r="5" fill="#e8b84b" />
              </g>
            </svg>

            {/* Travertine Stone Slab */}
            <div className="w-full h-24 rounded-t-2xl bg-gradient-to-b from-[#d9c7b2] via-[#ccb69e] to-[#baa188] border-t border-[#fff5ea]/60 shadow-2xl relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(#6b5340 1px, transparent 1px)",
                  backgroundSize: "18px 14px",
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Side Lane: Tilted Polaroid Campaign Cards */}
        <div className="hidden lg:flex lg:col-span-3 flex-col items-end gap-6 pr-2">
          <div className="w-44 bg-[#fbf8f4] p-2.5 pb-4 shadow-xl rotate-[6deg] hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-40 overflow-hidden bg-[#2b1416]/10">
              <img
                src={CAMPAIGN_PHOTOS[1].image}
                alt={CAMPAIGN_PHOTOS[1].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="font-display italic text-xs text-[#2b1416]">
                {CAMPAIGN_PHOTOS[1].title}
              </span>
              <span className="font-ui text-[9px] tracking-widest text-[#2b1416]/50">
                {CAMPAIGN_PHOTOS[1].number}
              </span>
            </div>
          </div>

          <div className="w-44 bg-[#fbf8f4] p-2.5 pb-4 shadow-xl -rotate-[4deg] -translate-x-8 hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-40 overflow-hidden bg-[#2b1416]/10">
              <img
                src={CAMPAIGN_PHOTOS[3].image}
                alt={CAMPAIGN_PHOTOS[3].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="font-display italic text-xs text-[#2b1416]">
                {CAMPAIGN_PHOTOS[3].title}
              </span>
              <span className="font-ui text-[9px] tracking-widest text-[#2b1416]/50">
                {CAMPAIGN_PHOTOS[3].number}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Corner Telemetry */}
      <div className="relative z-20 flex items-center justify-between text-[11px] font-ui font-semibold tracking-[0.24em] uppercase text-[#2b1416]/65 pt-4">
        <span>
          N° {fragrance.number} / 0{FRAGRANCES.length}
        </span>
        <span>{fragrance.concentration}</span>
      </div>
    </section>
  );
};
