"use client";

import React from "react";
import { FRAGRANCES } from "@/data/fragrances";
import { useStore } from "@/store/useStore";
import { ProductHero } from "./ProductHero";
import { StorySection } from "./StorySection";
import { OtherScentsArc } from "./OtherScentsArc";
import { WordTunnel } from "./WordTunnel";
import { CompositionSection } from "./CompositionSection";
import { WornAndWanted } from "./WornAndWanted";
import { FooterCTA } from "./FooterCTA";

export const ProductPage: React.FC = () => {
  const view = useStore((s) => s.view);
  const selectedId = useStore((s) => s.selectedId);

  if (view !== "product") return null;

  const fragrance =
    FRAGRANCES.find((f) => f.id === selectedId) || FRAGRANCES[0];

  return (
    <main className="relative w-full">
      <ProductHero fragrance={fragrance} />
      <StorySection fragrance={fragrance} />
      <OtherScentsArc current={fragrance} />
      <WordTunnel fragrance={fragrance} />
      <CompositionSection fragrance={fragrance} />
      <WornAndWanted />
      <FooterCTA />
    </main>
  );
};
