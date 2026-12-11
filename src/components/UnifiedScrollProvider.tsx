"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "@/store/useStore";
import { scrollTelemetry } from "@/lib/scrollTelemetry";

gsap.registerPlugin(ScrollTrigger);

export const UnifiedScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const view = useStore((s) => s.view);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    lenis.on("scroll", (e: { velocity: number }) => {
      scrollTelemetry.velocity = e.velocity || 0;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
      // Smoothly decay velocity when idle
      scrollTelemetry.velocity *= 0.92;
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [view]);

  return <>{children}</>;
};
