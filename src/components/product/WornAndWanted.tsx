"use client";

import React, { useRef, useState } from "react";
import { CAMPAIGN_PHOTOS } from "@/data/fragrances";

const FILTERS = ["ALL", "ATELIER", "CAMPAIGN", "NIGHT", "SKIN"] as const;

export const WornAndWanted: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [offset, setOffset] = useState(0);
  const dragRef = useRef<{ startX: number; startOffset: number } | null>(null);

  const photos =
    filter === "ALL"
      ? CAMPAIGN_PHOTOS
      : CAMPAIGN_PHOTOS.filter((p) => p.category === filter);

  return (
    <section
      className="relative w-full py-24 overflow-hidden bg-[#f7f2ec] select-none"
      onPointerDown={(e) => {
        dragRef.current = { startX: e.clientX, startOffset: offset };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current) return;
        const dx = e.clientX - dragRef.current.startX;
        const clamped = Math.max(-360, Math.min(360, dragRef.current.startOffset + dx));
        setOffset(clamped);
      }}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      onPointerLeave={() => {
        dragRef.current = null;
      }}
    >
      {/* Top Header & Filter Pills */}
      <div className="px-6 sm:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-14">
        <h2 className="font-ui font-black text-4xl sm:text-7xl tracking-tight text-[#2b1416] uppercase leading-none">
          WORN{" "}
          <span className="font-display italic font-bold lowercase text-[#b3261e]">
            &amp; wanted
          </span>
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                setOffset(0);
              }}
              className={`px-4 py-1.5 rounded-full text-[10px] font-ui font-bold tracking-[0.2em] uppercase border transition-all cursor-pointer ${
                filter === f
                  ? "bg-[#6e1a1e] text-[#eee4da] border-[#6e1a1e]"
                  : "bg-transparent text-[#2b1416]/70 border-[#2b1416]/20 hover:border-[#6e1a1e]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Draggable Photo Arc */}
      <div
        className="flex items-center justify-center gap-5 sm:gap-7 px-6 transition-transform duration-150 ease-out cursor-grab active:cursor-grabbing"
        style={{ transform: `translate3d(${offset}px, 0, 0)` }}
      >
        {photos.map((photo, idx) => {
          const mid = (photos.length - 1) / 2;
          const dist = idx - mid;
          const arcY = Math.pow(dist, 2) * 5;
          const tiltY = dist * -4;

          return (
            <div
              key={photo.id}
              className="shrink-0 w-48 sm:w-64 h-64 sm:h-80 relative rounded-sm overflow-hidden shadow-xl group"
              style={{
                transform: `translateY(${arcY}px) perspective(1000px) rotateY(${tiltY}deg)`,
              }}
            >
              <img
                src={photo.image}
                alt={photo.title}
                draggable={false}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b1416]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#eee4da]">
                <p className="font-ui text-[9px] font-bold tracking-[0.24em] uppercase opacity-75">
                  {photo.category}
                </p>
                <p className="font-display italic text-lg">{photo.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Curved Bottom Marquee */}
      <div className="mt-14 w-full overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1200 100" className="w-full h-20">
          <defs>
            <path
              id="wornCurve"
              d="M -100,105 Q 600,10 1300,105"
              fill="none"
            />
          </defs>
          <text
            fill="#6e1a1e"
            fontSize="16"
            fontFamily="var(--font-fraunces), Georgia, serif"
            fontStyle="italic"
            letterSpacing="2"
          >
            <textPath href="#wornCurve" startOffset="6%">
              ✦ Worn on skin ✦ Shot in India ✦ Campaign N°1 ✦ Rouge &amp; oxblood ✦ Six iconic scents ✦ Worn on skin ✦
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
};
