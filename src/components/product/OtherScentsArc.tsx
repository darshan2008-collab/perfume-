"use client";

import React, { useEffect, useRef, useState } from "react";
import { FRAGRANCES, Fragrance } from "@/data/fragrances";
import { bottleRegistry } from "@/lib/bottleRegistry";
import { useStore } from "@/store/useStore";

interface OtherScentsArcProps {
  current: Fragrance;
}

export const OtherScentsArc: React.FC<OtherScentsArcProps> = ({ current }) => {
  const selectFragrance = useStore((s) => s.selectFragrance);
  const goHome = useStore((s) => s.goHome);
  const lang = useStore((s) => s.lang);

  const others = FRAGRANCES.filter((f) => f.id !== current.id);
  const slots: Array<
    { type: "yours"; fragrance: Fragrance } | { type: "other"; fragrance: Fragrance }
  > = [
    { type: "other", fragrance: others[0] },
    { type: "other", fragrance: others[1] },
    { type: "yours", fragrance: current },
    { type: "other", fragrance: others[2] },
    { type: "other", fragrance: others[3] },
    { type: "other", fragrance: others[4] },
  ];

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const arcTrackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const velocityRef = useRef(0);
  const dragRef = useRef<{
    startX: number;
    startOffset: number;
    lastX: number;
    moved: boolean;
  } | null>(null);

  const yoursRef = useRef<HTMLDivElement | null>(null);
  const otherRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const hoveredIdRef = useRef<string | null>(null);
  hoveredIdRef.current = hoveredId;

  // Smooth momentum & hover-glide loop (zero React re-renders!)
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      if (!dragRef.current) {
        if (Math.abs(velocityRef.current) > 0.08) {
          targetOffsetRef.current = Math.max(
            -320,
            Math.min(320, targetOffsetRef.current + velocityRef.current)
          );
          velocityRef.current *= 0.93;
        }
      }
      offsetRef.current += (targetOffsetRef.current - offsetRef.current) * 0.14;
      if (arcTrackRef.current) {
        arcTrackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const el = yoursRef.current;
    if (!el) return;
    return bottleRegistry.register(
      "hero-yours-slot",
      current.id,
      el,
      () => ({
        rotX: 0.04,
        rotY: 0.15,
        rotZ: 0,
        scaleMult: 0.92,
      }),
      30
    );
  }, [current.id]);

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    others.forEach((f, idx) => {
      const el = otherRefs.current[f.id];
      if (!el) return;
      cleanups.push(
        bottleRegistry.register(
          `arc-${f.id}`,
          f.id,
          el,
          () => {
            const isHovered = hoveredIdRef.current === f.id;
            return {
              rotX: isHovered ? 0.08 : 0.04,
              rotY: isHovered ? 0.35 : (idx % 2 === 0 ? 1 : -1) * 0.12,
              rotZ: 0,
              scaleMult: isHovered ? 1.03 : 0.95,
            };
          },
          5
        )
      );
    });
    return () => cleanups.forEach((fn) => fn());
  }, [others]);

  return (
    <section
      className="relative w-full py-24 overflow-hidden bg-[#f7f2ec] select-none"
      onPointerDown={(e) => {
        velocityRef.current = 0;
        dragRef.current = {
          startX: e.clientX,
          startOffset: targetOffsetRef.current,
          lastX: e.clientX,
          moved: false,
        };
      }}
      onPointerMove={(e) => {
        if (dragRef.current) {
          const dx = e.clientX - dragRef.current.startX;
          if (Math.abs(dx) > 6) dragRef.current.moved = true;
          velocityRef.current = (e.clientX - dragRef.current.lastX) * 0.45;
          dragRef.current.lastX = e.clientX;
          targetOffsetRef.current = Math.max(
            -320,
            Math.min(320, dragRef.current.startOffset + dx)
          );
        } else {
          // Subtle pointer-follow horizontal glide when hovering over the arc
          const normX = (e.clientX / window.innerWidth - 0.5) * 2;
          targetOffsetRef.current = -normX * 75;
        }
      }}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      onPointerLeave={() => {
        dragRef.current = null;
        setHoveredId(null);
      }}
    >
      {/* Header Row */}
      <div className="px-6 sm:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <h2 className="font-ui font-black text-4xl sm:text-7xl tracking-tight text-[#2b1416] uppercase leading-none">
          OTHER{" "}
          <span className="font-display italic font-bold lowercase text-[#b3261e]">
            scents
          </span>
        </h2>
        <button
          onClick={goHome}
          className="font-ui text-[11px] font-bold tracking-[0.22em] uppercase text-[#2b1416] border-b border-[#2b1416]/40 pb-1 hover:text-[#b3261e] hover:border-[#b3261e] transition-colors self-start sm:self-auto cursor-pointer"
        >
          {lang === "TA"
            ? "முழு தொகுப்பையும் பார்க்க →"
            : "VIEW THE WHOLE COLLECTION →"}
        </button>
      </div>

      {/* Draggable + Hover-Gliding Arc of Cards */}
      <div
        ref={arcTrackRef}
        className="flex items-center justify-center gap-5 sm:gap-7 px-6 cursor-grab active:cursor-grabbing will-change-transform"
      >
        {slots.map((slot, idx) => {
          const distFromCenter = idx - 2;
          const arcY = Math.pow(distFromCenter, 2) * 8;
          const tiltY = distFromCenter * -5;
          const f = slot.fragrance;

          if (slot.type === "yours") {
            return (
              <div
                key={`yours-${f.id}`}
                className="shrink-0 w-44 sm:w-52 flex flex-col transition-transform duration-300"
                style={{
                  transform: `translateY(${arcY}px) perspective(900px) rotateY(${tiltY}deg)`,
                }}
              >
                <div className="relative h-64 sm:h-72 rounded-sm border border-dashed border-[#2b1416]/40 bg-[#eee4da]/40 p-3 flex flex-col justify-between items-center">
                  <div className="w-full flex items-center justify-between text-[10px] font-ui font-semibold text-[#2b1416]/60">
                    <span>N° {f.number}</span>
                    <span className="w-2 h-2 rounded-full bg-[#6e1a1e]" />
                  </div>
                  <div ref={yoursRef} className="w-32 h-44 pointer-events-none" />
                  <span className="font-ui text-[9px] tracking-[0.25em] uppercase text-[#2b1416]/50">
                    YOURS
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <p className="font-display italic text-base text-[#2b1416]">
                      {f.brand} {f.name}
                    </p>
                    <p className="font-ui text-[10px] text-[#2b1416]/55">
                      {f.family}
                    </p>
                  </div>
                  <span className="font-ui text-[10px] text-[#b3261e] font-semibold">
                    wearing now
                  </span>
                </div>
              </div>
            );
          }

          const isHovered = hoveredId === f.id;

          return (
            <button
              key={f.id}
              onPointerEnter={() => setHoveredId(f.id)}
              onPointerLeave={() =>
                setHoveredId((prev) => (prev === f.id ? null : prev))
              }
              onClick={() => {
                if (!dragRef.current?.moved) {
                  selectFragrance(f.id);
                }
              }}
              className="shrink-0 w-48 sm:w-56 flex flex-col text-left group cursor-pointer transition-transform duration-300 ease-out"
              style={{
                transform: `translateY(${
                  isHovered ? arcY - 12 : arcY
                }px) perspective(900px) rotateY(${
                  isHovered ? 0 : tiltY
                }deg) scale(${isHovered ? 1.03 : 1})`,
              }}
            >
              <div
                className="relative h-64 sm:h-72 rounded-sm p-3.5 flex flex-col justify-between items-center transition-shadow duration-300 shadow-sm group-hover:shadow-xl"
                style={{ backgroundColor: f.moodBg }}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-ui font-semibold text-[#2b1416]/60">
                  <span>N° {f.number}</span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: f.sealColor }}
                  />
                </div>
                <div
                  ref={(el) => {
                    otherRefs.current[f.id] = el;
                  }}
                  className="w-36 h-48 pointer-events-none"
                />
                <span className="font-ui text-[9px] tracking-[0.22em] uppercase text-[#b3261e] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  VIEW SCENT →
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <div>
                  <p className="font-display text-base text-[#2b1416] group-hover:text-[#b3261e] transition-colors">
                    {f.brand} <span className="italic">{f.name}</span>
                  </p>
                  <p className="font-ui text-[10px] text-[#2b1416]/55">
                    {f.family}
                  </p>
                </div>
                <span className="font-ui text-[10px] text-[#2b1416]/70">
                  from ₹{f.price}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Curved Bottom Manifesto */}
      <div className="mt-14 w-full overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1200 110" className="w-full h-20">
          <defs>
            <path
              id="arcCurve"
              d="M -100,115 Q 600,5 1300,115"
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
            <textPath href="#arcCurve" startOffset="5%">
              ✦ TN47 Perfume ✦ Six iconic scents ✦ Distilled from spice, wood &amp; skin ✦ Fogg · Denver · KS · Wild Stone · Park Avenue · Engage ✦
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
};
