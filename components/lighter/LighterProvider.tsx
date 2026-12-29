"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { Check } from "lucide-react";
import type { LighterProduct, LighterStoreConfig } from "@/lib/lighter-types";
import LighterCartDrawer, { type LighterBagItem } from "./LighterCartDrawer";
import LighterTrackModal from "./LighterTrackModal";

interface LighterContextValue {
  config: LighterStoreConfig;
  bag: LighterBagItem[];
  bagCount: number;
  addToBag: (product: LighterProduct, qty?: number) => void;
  orderNow: (product: LighterProduct, qty?: number) => void;
  updateQty: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearBag: () => void;
  openCart: () => void;
  openTrack: () => void;
  showToast: (msg: string) => void;
  giftNote: string;
  setGiftNote: (note: string) => void;
}

const LighterContext = createContext<LighterContextValue | null>(null);
const BAG_STORAGE_KEY = "ember_lighter_bag_v1";

export function useLighter() {
  const ctx = useContext(LighterContext);
  if (!ctx) throw new Error("useLighter must be used inside LighterProvider");
  return ctx;
}

export default function LighterProvider({
  initialConfig,
  children,
}: {
  initialConfig: LighterStoreConfig;
  children: ReactNode;
}) {
  const [config, setConfig] = useState<LighterStoreConfig>(initialConfig);
  const [bag, setBag] = useState<LighterBagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [giftNote, setGiftNote] = useState("");

  // Toggle /lighter scrollbar theme (overrides global Elyqor green scrollbar)
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("ember-scrollbar");
    return () => {
      html.classList.remove("ember-scrollbar");
    };
  }, []);

  // Load persisted bag from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBag(parsed);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Save bag updates
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag, hydrated]);

  // Refresh live config from API
  useEffect(() => {
    let active = true;
    fetch("/api/lighter/config", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.config) setConfig(data.config);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const addToBag = useCallback(
    (product: LighterProduct, qty = 1) => {
      setBag((prev) => {
        const existing = prev.find((i) => i.productId === product.id);
        if (existing) {
          return prev.map((i) =>
            i.productId === product.id
              ? { ...i, quantity: Math.min(product.stock || 99, i.quantity + qty) }
              : i
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            brand: product.brand,
            sku: product.sku,
            imageUrl: product.imageUrl,
            price: product.price,
            stock: product.stock,
            quantity: qty,
          },
        ];
      });
      showToast(
        `Added to bag — ${product.name.slice(0, 26)}${product.name.length > 26 ? "…" : ""}`
      );
    },
    [showToast]
  );

  const orderNow = useCallback(
    (product: LighterProduct, qty = 1) => {
      addToBag(product, qty);
      setCartOpen(true);
    },
    [addToBag]
  );

  const updateQty = useCallback((productId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => {
          if (i.productId !== productId) return i;
          const next = i.quantity + delta;
          return next > 0 ? { ...i, quantity: Math.min(i.stock || 99, next) } : null;
        })
        .filter(Boolean) as LighterBagItem[]
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setBag((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const bagCount = bag.reduce((s, i) => s + i.quantity, 0);
  const accent = config.accentColor || "#A4004F";

  return (
    <LighterContext.Provider
      value={{
        config,
        bag,
        bagCount,
        addToBag,
        orderNow,
        updateQty,
        removeItem,
        clearBag,
        openCart: () => setCartOpen(true),
        openTrack: () => setTrackOpen(true),
        showToast,
        giftNote,
        setGiftNote,
      }}
    >
      {children}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-[#111011] border border-white/15 text-xs font-medium text-[#FAF9F7] shadow-2xl flex items-center gap-2.5 whitespace-nowrap ember-fade-up">
          <Check className="w-3.5 h-3.5 text-[#FF7AB5]" />
          <span>{toast}</span>
        </div>
      )}

      <LighterCartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={bag}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClearBag={clearBag}
        bundleTiers={config.bundleTiers}
        shipping={config.shipping}
        accentColor={accent}
        hotline={config.contact.hotline}
        defaultGiftNote={giftNote}
      />

      <LighterTrackModal
        isOpen={trackOpen}
        onClose={() => setTrackOpen(false)}
        accentColor={accent}
      />
    </LighterContext.Provider>
  );
}
