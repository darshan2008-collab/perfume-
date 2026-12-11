"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";

export const TopBar: React.FC = () => {
  const lang = useStore((s) => s.lang);
  const setLang = useStore((s) => s.setLang);
  const view = useStore((s) => s.view);
  const goHome = useStore((s) => s.goHome);
  const setMenuOpen = useStore((s) => s.setMenuOpen);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-5 sm:px-8 py-5 flex items-center justify-between pointer-events-none">
      {/* Left: Language Toggle */}
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#2b1416]/20 bg-[#eee4da]/85 backdrop-blur-md p-1 shadow-sm">
        {(["EN", "TA"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
              lang === l
                ? "bg-[#6e1a1e] text-[#eee4da]"
                : "text-[#2b1416]/70 hover:text-[#2b1416]"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {/* Center: House Brand Mark */}
      <button
        onClick={goHome}
        className="pointer-events-auto group flex flex-col items-center text-center cursor-pointer px-4 py-1.5 rounded-full bg-[#eee4da]/85 backdrop-blur-md border border-[#2b1416]/15 shadow-sm"
        title={view === "product" ? "Return to Collection" : "TN47 Perfume"}
      >
        <svg
          width="18"
          height="22"
          viewBox="0 0 18 22"
          fill="none"
          className="mb-1 text-[#6e1a1e] group-hover:scale-110 transition-transform duration-300"
        >
          <rect
            x="6.5"
            y="1"
            width="5"
            height="3.5"
            rx="0.8"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="3"
            y="6"
            width="12"
            height="14"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="9" cy="13" r="2.2" fill="#b3261e" />
        </svg>
        <span className="font-ui text-[13px] font-bold tracking-[0.26em] text-[#2b1416] uppercase leading-none">
          TN47
        </span>
        <span className="font-display italic text-[13px] text-[#6e1a1e] leading-tight">
          Perfume
        </span>
      </button>

      {/* Right: Menu + Cart */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <button
          onClick={() => setMenuOpen(true)}
          className="px-5 py-2 rounded-full border border-[#2b1416]/25 bg-[#eee4da]/85 backdrop-blur-md text-[11px] font-semibold tracking-[0.2em] uppercase text-[#2b1416] hover:bg-[#6e1a1e] hover:text-[#eee4da] hover:border-[#6e1a1e] transition-all duration-300 cursor-pointer"
        >
          {lang === "TA" ? "பட்டியல்" : "MENU"}
        </button>

        <button
          onClick={() => setCartOpen(true)}
          className="relative w-10 h-10 rounded-full bg-[#6e1a1e] text-[#eee4da] flex items-center justify-center hover:bg-[#b3261e] transition-colors duration-300 shadow-md cursor-pointer"
          aria-label="Open bag"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#2b1416] text-[#eee4da] text-[10px] font-bold flex items-center justify-center">
            {totalItems}
          </span>
        </button>
      </div>
    </header>
  );
};
