"use client";

import dynamic from "next/dynamic";
import { UnifiedScrollProvider } from "@/components/UnifiedScrollProvider";
import { TopBar } from "@/components/TopBar";
import { PreloaderMist } from "@/components/PreloaderMist";
import { HomeCarousel } from "@/components/HomeCarousel";
import { ProductPage } from "@/components/product/ProductPage";
import { Drawers } from "@/components/Drawers";

const SharedCanvas = dynamic(
  () => import("@/components/three/SharedCanvas").then((m) => m.SharedCanvas),
  { ssr: false }
);

export default function Page() {
  return (
    <UnifiedScrollProvider>
      <div className="relative min-h-screen w-full">
        {/* Persistent fixed 3D WebGL Canvas (always on top of text & photos) */}
        <SharedCanvas />

        {/* Preloader Mist Intro */}
        <PreloaderMist />

        {/* Persistent Top Header */}
        <TopBar />

        {/* Home Diagonal Arc Carousel */}
        <HomeCarousel />

        {/* Product Scroll Story Experience */}
        <ProductPage />

        {/* Menu & Bag Drawers */}
        <Drawers />
      </div>
    </UnifiedScrollProvider>
  );
}
