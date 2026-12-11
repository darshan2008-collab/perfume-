"use client";

import React, { useEffect, useRef, useState } from "react";
import { Fragrance, CAMPAIGN_PHOTOS } from "@/data/fragrances";
import { bottleRegistry } from "@/lib/bottleRegistry";

export const CompositionSection: React.FC<{ fragrance: Fragrance }> = ({
  fragrance,
}) => {
  const bottleRef = useRef<HTMLDivElement | null>(null);
  const [activeMovement, setActiveMovement] = useState<"TOP" | "HEART" | "BASE">(
    "HEART"
  );

  useEffect(() => {
    const el = bottleRef.current;
    if (!el) return;
    const rotMap = { TOP: -0.3, HEART: 0.15, BASE: 0.65 };
    return bottleRegistry.register(
      "hero-composition",
      fragrance.id,
      el,
      () => ({
        rotX: 0.05,
        rotY: rotMap[activeMovement],
        rotZ: 0,
        scaleMult: 1.08,
      }),
      25
    );
  }, [fragrance.id, activeMovement]);

  const allNotes = [
    ...fragrance.notes.top,
    ...fragrance.notes.heart,
    ...fragrance.notes.base,
  ]
    .join("  ·  ")
    .toUpperCase();

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f7f2ec] py-24 px-6 sm:px-12 flex flex-col justify-between">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto relative z-10">
        {/* Left Column: Heading + I TOP NOTES */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-14">
          <div>
            <p className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#6e1a1e] mb-2">
              THE COMPOSITION
            </p>
            <h2 className="font-ui font-black text-3xl sm:text-4xl tracking-tight text-[#2b1416] uppercase leading-[1.05]">
              THREE MOVEMENTS,
              <br />
              <span className="font-display italic font-bold lowercase text-[#b3261e]">
                one signature.
              </span>
            </h2>
          </div>

          <div
            onMouseEnter={() => setActiveMovement("TOP")}
            className="cursor-pointer group"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-[#2b1416]/20 mb-4">
              <span className="font-display font-bold text-sm text-[#6e1a1e]">
                I
              </span>
              <span className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#2b1416]/75">
                TOP NOTES
              </span>
            </div>
            <div className="font-display italic text-2xl sm:text-3xl text-[#2b1416] leading-snug group-hover:text-[#b3261e] transition-colors">
              {fragrance.notes.top.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>
            <p className="font-ui text-xs text-[#2b1416]/55 mt-3">
              The first fifteen minutes
            </p>
          </div>
        </div>

        {/* Center Column: Orbiting Ring + Bottle Placeholder */}
        <div className="lg:col-span-4 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
          {/* Rotating Notes Orbit SVG */}
          <svg
            viewBox="0 0 440 440"
            className="w-[340px] sm:w-[430px] h-[340px] sm:h-[430px] pointer-events-none animate-spin-slow"
          >
            <circle
              cx="220"
              cy="220"
              r="205"
              fill="none"
              stroke="#6e1a1e"
              strokeWidth="0.8"
              strokeDasharray="2 6"
              opacity="0.35"
            />
            <circle
              cx="220"
              cy="220"
              r="152"
              fill="none"
              stroke="#6e1a1e"
              strokeWidth="0.7"
              opacity="0.2"
            />
            <defs>
              <path
                id="orbitRingText"
                d="M 220,220 m -175,0 a 175,175 0 1,1 350,0 a 175,175 0 1,1 -350,0"
              />
            </defs>
            <text
              fill="#6e1a1e"
              fontSize="11.5"
              fontFamily="var(--font-manrope), sans-serif"
              fontWeight="600"
              letterSpacing="5.5"
            >
              <textPath href="#orbitRingText" startOffset="0%">
                {allNotes}
              </textPath>
            </text>
          </svg>

          {/* Small Polaroids flanking the ring (kept in side lanes) */}
          <div className="hidden sm:block absolute -left-8 top-8 w-24 bg-[#fbf8f4] p-1.5 pb-3 shadow-lg -rotate-6 pointer-events-none">
            <img
              src={CAMPAIGN_PHOTOS[5].image}
              alt={CAMPAIGN_PHOTOS[5].title}
              className="w-full h-24 object-cover"
            />
            <p className="font-display italic text-[10px] text-[#2b1416] mt-1">
              {CAMPAIGN_PHOTOS[5].title}
            </p>
          </div>

          <div className="hidden sm:block absolute -right-8 bottom-12 w-24 bg-[#fbf8f4] p-1.5 pb-3 shadow-lg rotate-6 pointer-events-none">
            <img
              src={CAMPAIGN_PHOTOS[4].image}
              alt={CAMPAIGN_PHOTOS[4].title}
              className="w-full h-24 object-cover"
            />
            <p className="font-display italic text-[10px] text-[#2b1416] mt-1">
              {CAMPAIGN_PHOTOS[4].title}
            </p>
          </div>

          {/* 3D Bottle Target */}
          <div
            ref={bottleRef}
            className="absolute w-52 h-68 sm:w-60 sm:h-76 pointer-events-none"
          />
        </div>

        {/* Right Column: II HEART NOTES & III BASE NOTES */}
        <div className="lg:col-span-4 flex flex-col gap-12 lg:text-right">
          <div
            onMouseEnter={() => setActiveMovement("HEART")}
            className="cursor-pointer group"
          >
            <div className="flex items-center lg:justify-end gap-3 pb-3 border-b border-[#2b1416]/20 mb-4">
              <span className="font-display font-bold text-sm text-[#6e1a1e]">
                II
              </span>
              <span className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#2b1416]/75">
                HEART NOTES
              </span>
            </div>
            <div className="font-display italic text-2xl sm:text-3xl text-[#2b1416] leading-snug group-hover:text-[#b3261e] transition-colors">
              {fragrance.notes.heart.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>
            <p className="font-ui text-xs text-[#2b1416]/55 mt-3">
              From the first hour
            </p>
          </div>

          <div
            onMouseEnter={() => setActiveMovement("BASE")}
            className="cursor-pointer group"
          >
            <div className="flex items-center lg:justify-end gap-3 pb-3 border-b border-[#2b1416]/20 mb-4">
              <span className="font-display font-bold text-sm text-[#6e1a1e]">
                III
              </span>
              <span className="font-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#2b1416]/75">
                BASE NOTES
              </span>
            </div>
            <div className="font-display italic text-2xl sm:text-3xl text-[#2b1416] leading-snug group-hover:text-[#b3261e] transition-colors">
              {fragrance.notes.base.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>
            <p className="font-ui text-xs text-[#2b1416]/55 mt-3">
              What stays on the skin
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Movement Bar */}
      <div className="max-w-md mx-auto w-full mt-12">
        <div className="flex items-center justify-between text-[10px] font-ui font-bold tracking-[0.24em] uppercase text-[#2b1416]/65 mb-2">
          {(["TOP", "HEART", "BASE"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setActiveMovement(m)}
              className={`cursor-pointer transition-colors ${
                activeMovement === m ? "text-[#b3261e]" : "hover:text-[#2b1416]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="w-full h-[2px] bg-[#2b1416]/15 relative">
          <div
            className="h-full bg-[#6e1a1e] transition-all duration-500"
            style={{
              width: "33.33%",
              marginLeft:
                activeMovement === "TOP"
                  ? "0%"
                  : activeMovement === "HEART"
                  ? "33.33%"
                  : "66.66%",
            }}
          />
        </div>
      </div>
    </section>
  );
};
