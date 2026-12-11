"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface MistDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

export const FooterCTA: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotsRef = useRef<MistDot[]>([]);
  const [copied, setCopied] = useState(false);
  const [orbOffset, setOrbOffset] = useState({ x: 0, y: 0 });
  const [spraying, setSpraying] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 520;
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const arr = dotsRef.current;
      for (let i = arr.length - 1; i >= 0; i--) {
        const d = arr[i];
        d.life++;
        if (d.life >= d.maxLife) {
          arr.splice(i, 1);
          continue;
        }
        d.x += d.vx;
        d.y += d.vy;
        d.r += 0.35;
        const alpha = (1 - d.life / d.maxLife) * 0.25;
        ctx.fillStyle = `rgba(201, 160, 78, ${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const spawnMist = (x: number, y: number, count = 4) => {
    for (let i = 0; i < count; i++) {
      dotsRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -0.6 - Math.random() * 1.8,
        r: 6 + Math.random() * 14,
        life: 0,
        maxLife: 45 + Math.random() * 30,
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText("atelier@tn47perfume.in");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      className="relative w-full overflow-hidden bg-[#2b1416] text-[#eee4da] pt-24 pb-8 px-6 sm:px-12"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        spawnMist(e.clientX - rect.left, e.clientY - rect.top, 2);
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center">
        <p className="font-ui text-[10px] font-bold tracking-[0.3em] uppercase text-[#c9a04e] mb-4">
          CONTACT THE ATELIER
        </p>

        <h2 className="font-display text-3xl sm:text-5xl font-bold max-w-2xl leading-tight mb-10">
          Questions, press, or{" "}
          <span className="italic text-[#b3261e]">private editions?</span>
        </h2>

        {/* Magnetic Spray Orb */}
        <div
          className="relative mb-10"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
            setOrbOffset({ x: dx, y: dy });
          }}
          onPointerLeave={() => setOrbOffset({ x: 0, y: 0 })}
        >
          <button
            onClick={(e) => {
              const rect = e.currentTarget.closest("footer")!.getBoundingClientRect();
              spawnMist(e.clientX - rect.left, e.clientY - rect.top, 28);
              setSpraying(true);
              setTimeout(() => setSpraying(false), 500);
              handleCopy();
            }}
            style={{
              transform: `translate3d(${orbOffset.x}px, ${orbOffset.y}px, 0) scale(${
                spraying ? 1.12 : 1
              })`,
            }}
            className="w-32 h-32 rounded-full bg-[#6e1a1e] border border-[#c9a04e]/50 flex flex-col items-center justify-center shadow-2xl transition-transform duration-200 hover:bg-[#b3261e] cursor-pointer"
          >
            <span className="font-display italic text-lg text-[#eee4da]">
              {spraying ? "Sprayed!" : "Spray"}
            </span>
            <span className="font-ui text-[9px] tracking-[0.22em] uppercase text-[#c9a04e] mt-1">
              CLICK TO COPY
            </span>
          </button>
        </div>

        {/* Copy-to-clipboard email pill */}
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#eee4da]/20 hover:border-[#c9a04e] transition-colors font-ui text-xs tracking-[0.18em] uppercase cursor-pointer"
        >
          <span>atelier@tn47perfume.in</span>
          {copied ? (
            <Check className="w-4 h-4 text-[#c9a04e]" />
          ) : (
            <Copy className="w-4 h-4 text-[#eee4da]/60" />
          )}
        </button>

        {/* Giant Wordmark Footer */}
        <div className="w-full mt-20 pt-8 border-t border-[#eee4da]/10 flex flex-col items-center">
          <div className="font-ui font-black text-[12vw] sm:text-[10.5vw] leading-[0.82] tracking-tighter text-[#eee4da]/10 select-none uppercase whitespace-nowrap">
            TN47 PERFUME
          </div>
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 mt-6 text-[10px] font-ui tracking-[0.2em] uppercase text-[#eee4da]/45">
            <span>TN47 PERFUME — INDIAN SCENT ARCHIVE</span>
            <span>UI CONCEPT · ALL COMMERCE IS DUMMY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
