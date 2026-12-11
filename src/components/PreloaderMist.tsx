"use client";

import React, { useEffect, useRef, useState } from "react";
import { useStore } from "@/store/useStore";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

export const PreloaderMist: React.FC = () => {
  const introComplete = useStore((s) => s.introComplete);
  const setIntroComplete = useStore((s) => s.setIntroComplete);
  const lang = useStore((s) => s.lang);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [blooming, setBlooming] = useState(false);
  const pressingRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const progressRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    pointerRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
  }, []);

  useEffect(() => {
    if (introComplete) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const colors = [
      "rgba(238, 228, 218, 0.7)",
      "rgba(201, 160, 78, 0.45)",
      "rgba(179, 38, 30, 0.25)",
      "rgba(255, 248, 240, 0.65)",
    ];

    const emitBurst = (count: number) => {
      const { x, y } = pointerRef.current;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
        const speed = 2.5 + Math.random() * 6.5;
        particlesRef.current.push({
          x,
          y: y - 16,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
          vy: Math.sin(angle) * speed,
          size: 8 + Math.random() * 26,
          alpha: 0.75,
          life: 0,
          maxLife: 45 + Math.random() * 45,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (pressingRef.current && progressRef.current < 100) {
        progressRef.current = Math.min(100, progressRef.current + 1.85);
        setProgress(Math.round(progressRef.current));
        emitBurst(5);

        if (progressRef.current >= 100) {
          setBlooming(true);
          setTimeout(() => {
            setIntroComplete(true);
          }, 700);
        }
      }

      // Advect particles with gentle curl-like drift
      const arr = particlesRef.current;
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i];
        p.life++;
        if (p.life >= p.maxLife) {
          arr.splice(i, 1);
          continue;
        }
        const t = p.life / p.maxLife;
        p.vx += Math.sin(p.y * 0.02 + p.life * 0.08) * 0.08;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.size += 0.55;
        const fade = (1 - t) * p.alpha;

        ctx.save();
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [introComplete, setIntroComplete]);

  if (introComplete) return null;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center select-none transition-all duration-700 ${
        blooming
          ? "bg-[#eee4da] opacity-0 scale-105 pointer-events-none"
          : "bg-[#2b1416] text-[#eee4da]"
      }`}
      onPointerMove={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerDown={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY };
        pressingRef.current = true;
      }}
      onPointerUp={() => {
        pressingRef.current = false;
      }}
      onPointerLeave={() => {
        pressingRef.current = false;
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p className="font-ui text-[11px] tracking-[0.35em] uppercase text-[#c9a04e] mb-3">
          TN47 PERFUME · INDIA
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mb-2">
          Six <span className="italic text-[#b3261e]">Iconic</span> Scents
        </h1>
        <p className="font-ui text-xs sm:text-sm text-[#eee4da]/70 max-w-md mb-10">
          {lang === "TA"
            ? "நறுமணத்தைத் தெளிக்க அழுத்திப் பிடிக்கவும்"
            : "Press and hold anywhere to spray the mist and enter the atelier"}
        </p>

        {/* Hold Ring & Atomizer */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke="rgba(238,228,218,0.18)"
              strokeWidth="2"
              fill="none"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke="#c9a04e"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display italic text-xl text-[#eee4da]">
              {progress}%
            </span>
            <span className="font-ui text-[9px] tracking-[0.25em] uppercase text-[#eee4da]/60 mt-0.5">
              HOLD
            </span>
          </div>
        </div>

        {/* Instant Skip button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setBlooming(true);
            setTimeout(() => setIntroComplete(true), 450);
          }}
          className="mt-10 px-5 py-2 rounded-full border border-[#eee4da]/25 text-[11px] font-ui tracking-[0.24em] uppercase text-[#eee4da]/75 hover:bg-[#eee4da] hover:text-[#2b1416] transition-all cursor-pointer"
        >
          {lang === "TA" ? "தவிர்க்கவும் →" : "ENTER DIRECTLY →"}
        </button>
      </div>
    </div>
  );
};
