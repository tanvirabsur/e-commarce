"use client";

import { ShoppingBag, X, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  img: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty?: (id: string, delta: number) => void;
  onRemoveItem?: (id: string) => void;
  onCheckout?: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalQuantity = items.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckoutClick = () => {
    if (onCheckout) {
      onCheckout();
    } else {
      alert("Order initiated! Our concierge team will contact you to verify Cash on Delivery.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs transition-opacity animate-fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-6 overflow-hidden">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <h3 className="font-bold text-base text-[#0F2F2A] flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#2F6F4E]" />
            <span>Your Shopping Bag ({totalQuantity})</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-[#0F2F2A] hover:bg-slate-100 transition"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Items List */}
        <div className="flex-1 divide-y divide-slate-100 overflow-y-auto py-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 stroke-1" />
              <p className="font-semibold text-sm text-[#0F2F2A]">Your shopping bag is empty</p>
              <p className="text-xs text-slate-500 max-w-xs">
                Explore our summer collections, designer apparel, and verified artisan creations.
              </p>
              <button
                onClick={onClose}
                className="mt-2 text-xs font-bold text-[#2F6F4E] hover:underline"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-14 h-14 rounded-md object-cover bg-slate-100 shrink-0 border border-slate-200"
                  />
                  <div>
                    <p className="font-bold text-[#0F2F2A] line-clamp-1">{item.name}</p>
                    <p className="text-slate-500 mt-0.5">৳ {item.price.toLocaleString()} each</p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-slate-200 rounded-md">
                        <button
                          onClick={() => onUpdateQty && onUpdateQty(item.id, -1)}
                          className="px-2 py-0.5 text-slate-600 hover:text-[#0F2F2A] hover:bg-slate-100 transition"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-[11px] font-bold text-[#0F2F2A]">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty && onUpdateQty(item.id, 1)}
                          className="px-2 py-0.5 text-slate-600 hover:text-[#0F2F2A] hover:bg-slate-100 transition"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      {onRemoveItem && (
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <span className="font-bold text-[#0F2F2A] shrink-0 text-sm">
                  ৳ {(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex justify-between text-sm font-bold">
              <span>Subtotal:</span>
              <span className="font-black text-[#0F2F2A] text-lg">৳ {cartTotal.toLocaleString()}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Free delivery included on this order. Cash on Delivery active nationwide with 100% inspection guarantee.
            </p>
            <button
              onClick={handleCheckoutClick}
              className="w-full py-3.5 rounded-md bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs shadow-md transition btn-press-effect uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
