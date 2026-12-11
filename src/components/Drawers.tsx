"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { FRAGRANCES } from "@/data/fragrances";
import { useStore } from "@/store/useStore";

export const Drawers: React.FC = () => {
  const menuOpen = useStore((s) => s.menuOpen);
  const setMenuOpen = useStore((s) => s.setMenuOpen);
  const cartOpen = useStore((s) => s.cartOpen);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const selectFragrance = useStore((s) => s.selectFragrance);
  const goHome = useStore((s) => s.goHome);
  const cart = useStore((s) => s.cart);
  const updateQty = useStore((s) => s.updateQty);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const lang = useStore((s) => s.lang);

  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.fragrance.price * item.quantity,
    0
  );

  return (
    <>
      {/* Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#2b1416]/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#eee4da] text-[#2b1416] h-full p-8 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#2b1416]/15">
                <span className="font-ui text-xs font-bold tracking-[0.25em] uppercase text-[#6e1a1e]">
                  {lang === "TA" ? "நறுமணப் பட்டியல்" : "COLLECTION INDEX"}
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 rounded-full border border-[#2b1416]/20 flex items-center justify-center hover:bg-[#6e1a1e] hover:text-[#eee4da] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => {
                  goHome();
                  setMenuOpen(false);
                }}
                className="w-full text-left py-4 border-b border-[#2b1416]/10 font-display italic text-2xl text-[#b3261e] hover:translate-x-2 transition-transform cursor-pointer"
              >
                00 · {lang === "TA" ? "முகப்பு" : "Home Carousel"}
              </button>

              <div className="divide-y divide-[#2b1416]/10">
                {FRAGRANCES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => {
                      selectFragrance(f.id);
                      setMenuOpen(false);
                    }}
                    className="w-full py-4 flex items-center justify-between text-left group hover:translate-x-2 transition-transform cursor-pointer"
                  >
                    <div>
                      <span className="font-ui text-[10px] tracking-[0.2em] text-[#2b1416]/50 block">
                        N° {f.number} · {f.brand}
                      </span>
                      <span className="font-display italic text-2xl text-[#2b1416] group-hover:text-[#b3261e] transition-colors">
                        {f.name}
                      </span>
                    </div>
                    <span className="font-ui text-xs font-semibold text-[#6e1a1e]">
                      ₹{f.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#2b1416]/50 pt-6">
              TN47 PERFUME · INDIA
            </p>
          </div>
        </div>
      )}

      {/* Cart Bag Drawer (Dummy Commerce) */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#2b1416]/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#eee4da] text-[#2b1416] h-full p-8 flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between pb-6 border-b border-[#2b1416]/15">
              <span className="font-ui text-xs font-bold tracking-[0.25em] uppercase text-[#6e1a1e]">
                {lang === "TA" ? "உங்கள் பை" : "YOUR BAG"}
              </span>
              <button
                onClick={() => {
                  setCartOpen(false);
                  setCheckedOut(false);
                }}
                className="w-9 h-9 rounded-full border border-[#2b1416]/20 flex items-center justify-center hover:bg-[#6e1a1e] hover:text-[#eee4da] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <p className="font-display italic text-2xl text-[#2b1416]/60">
                    {lang === "TA"
                      ? "உங்கள் பை காலியாக உள்ளது."
                      : "Your bag is empty."}
                  </p>
                  <p className="font-ui text-xs text-[#2b1416]/50 mt-2">
                    Select any fragrance to add it here.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {cart.map(({ fragrance, quantity }) => (
                    <div
                      key={fragrance.id}
                      className="flex items-center justify-between gap-4 pb-4 border-b border-[#2b1416]/10"
                    >
                      <div>
                        <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#2b1416]/60">
                          {fragrance.brand}
                        </p>
                        <p className="font-display italic text-xl text-[#2b1416]">
                          {fragrance.name}
                        </p>
                        <p className="font-ui text-xs text-[#6e1a1e] font-semibold mt-0.5">
                          ₹{fragrance.price} · {fragrance.size}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(fragrance.id, -1)}
                          className="w-7 h-7 rounded-full border border-[#2b1416]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-ui text-xs font-bold w-5 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQty(fragrance.id, 1)}
                          className="w-7 h-7 rounded-full border border-[#2b1416]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(fragrance.id)}
                          className="ml-1 text-[#b3261e] hover:opacity-75 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-6 border-t border-[#2b1416]/15">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-ui text-xs tracking-[0.2em] uppercase text-[#2b1416]/70">
                    TOTAL (DUMMY)
                  </span>
                  <span className="font-display text-2xl font-bold text-[#6e1a1e]">
                    ₹{subtotal}
                  </span>
                </div>
                <button
                  onClick={() => setCheckedOut(true)}
                  className="w-full py-3.5 rounded-full bg-[#6e1a1e] text-[#eee4da] font-ui text-xs font-bold tracking-[0.24em] uppercase hover:bg-[#b3261e] transition-colors cursor-pointer"
                >
                  {checkedOut ? "ORDER SIMULATED ✓" : "SIMULATE CHECKOUT"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
