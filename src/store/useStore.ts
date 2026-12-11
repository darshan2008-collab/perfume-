import { create } from "zustand";
import { FRAGRANCES, Fragrance } from "@/data/fragrances";

export type AppView = "home" | "product";
export type Language = "EN" | "TA";

export interface CartItem {
  fragrance: Fragrance;
  quantity: number;
}

interface AppState {
  // Intro / preloader state
  introComplete: boolean;
  setIntroComplete: (v: boolean) => void;

  // Navigation & Transition
  view: AppView;
  activeIndex: number;
  selectedId: string;
  isTransitioning: boolean;
  transitionProgress: number; // 0 = carousel, 1 = product hero
  setActiveIndex: (idx: number) => void;
  selectFragrance: (id: string) => void;
  goHome: () => void;
  setTransitioning: (v: boolean) => void;
  setTransitionProgress: (p: number) => void;

  // Language
  lang: Language;
  setLang: (l: Language) => void;

  // UI Drawers
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;

  // Cart (dummy commerce)
  cart: CartItem[];
  addToCart: (fragrance: Fragrance) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, delta: number) => void;

  // Scroll telemetry shared with 3D
  scrollVelocity: number;
  setScrollVelocity: (v: number) => void;
}

export const useStore = create<AppState>((set) => ({
  introComplete: false,
  setIntroComplete: (v) => set({ introComplete: v }),

  view: "home",
  activeIndex: 0,
  selectedId: FRAGRANCES[0].id,
  isTransitioning: false,
  transitionProgress: 0,

  setActiveIndex: (idx) => {
    const wrapped = ((idx % FRAGRANCES.length) + FRAGRANCES.length) % FRAGRANCES.length;
    set({
      activeIndex: wrapped,
      selectedId: FRAGRANCES[wrapped].id,
    });
  },

  selectFragrance: (id) => {
    const idx = FRAGRANCES.findIndex((f) => f.id === id);
    set({
      selectedId: id,
      activeIndex: idx >= 0 ? idx : 0,
      view: "product",
      isTransitioning: true,
    });
  },

  goHome: () =>
    set({
      view: "home",
      isTransitioning: false,
      transitionProgress: 0,
    }),

  setTransitioning: (v) => set({ isTransitioning: v }),
  setTransitionProgress: (p) => set({ transitionProgress: p }),

  lang: "EN",
  setLang: (l) => set({ lang: l }),

  menuOpen: false,
  setMenuOpen: (v) => set({ menuOpen: v }),
  cartOpen: false,
  setCartOpen: (v) => set({ cartOpen: v }),

  cart: [],
  addToCart: (fragrance) =>
    set((state) => {
      const existing = state.cart.find((c) => c.fragrance.id === fragrance.id);
      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.fragrance.id === fragrance.id
              ? { ...c, quantity: c.quantity + 1 }
              : c
          ),
          cartOpen: true,
        };
      }
      return {
        cart: [...state.cart, { fragrance, quantity: 1 }],
        cartOpen: true,
      };
    }),
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((c) => c.fragrance.id !== id),
    })),
  updateQty: (id, delta) =>
    set((state) => ({
      cart: state.cart
        .map((c) =>
          c.fragrance.id === id ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0),
    })),

  scrollVelocity: 0,
  setScrollVelocity: (v) => set({ scrollVelocity: v }),
}));
