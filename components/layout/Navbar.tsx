"use client";

import Link from "next/link";
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Store, 
  Truck, 
  User, 
  X,
  Menu
} from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  searchKeyword?: string;
  setSearchKeyword?: (kw: string) => void;
  wishlistCount?: number;
  cartCount?: number;
  cartTotal?: number;
  onOpenCart?: () => void;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  genderFilter?: "men" | "woman";
  onSelectGender?: (gender: "men" | "woman") => void;
}

export default function Navbar({
  searchKeyword = "",
  setSearchKeyword,
  wishlistCount = 0,
  cartCount = 0,
  cartTotal = 0,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  genderFilter,
  onSelectGender,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 transition-all font-sans">
      {/* 1. Top Utility Strip */}
      <div className="bg-[#0F2F2A] text-slate-300 text-[11px] py-2 px-4 border-b border-[#2F6F4E]/30">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[#88B04B] font-bold flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" />
              <span>Free Delivery across Bangladesh on orders over ৳ 3,000</span>
            </span>
            <span className="hidden md:inline text-slate-600">•</span>
            <span className="hidden md:inline text-slate-300">
              Cash on Delivery nationwide with 100% inspection guarantee
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/contact" 
              className="text-slate-300 hover:text-white transition hidden sm:inline"
            >
              Contact Helpline
            </Link>
            <span className="hidden sm:inline text-slate-700">|</span>
            <Link 
              href="/seller" 
              className="text-slate-300 hover:text-[#88B04B] transition flex items-center gap-1"
            >
              <Store className="w-3 h-3 text-[#88B04B]" />
              <span>Merchant Hub</span>
            </Link>
            <span className="text-slate-700">|</span>
            <Link 
              href="/admin" 
              className="text-slate-300 hover:text-white transition"
            >
              Platform Console
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-3.5 flex items-center justify-between gap-4 sm:gap-8">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#0F2F2A] hover:bg-slate-100 rounded-md"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand Logo */}
        <Link href="/" className="group shrink-0 flex items-center gap-2">
          <span className="font-extrabold text-2xl tracking-tight text-[#0F2F2A] font-serif sm:font-sans group-hover:text-[#2F6F4E] transition">
            Elyqor Studio
          </span>
        </Link>

        {/* Centered Sleek Search Bar */}
        <div className="flex-1 max-w-xl mx-auto relative hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword && setSearchKeyword(e.target.value)}
            placeholder="Search product, style, artisan category..."
            className="w-full bg-[#F4F5F7] border border-slate-200/80 hover:border-slate-300 focus:border-[#0F2F2A] focus:bg-white rounded-lg pl-11 pr-10 py-2.5 text-xs text-[#0F2F2A] placeholder:text-slate-400 focus:outline-none transition shadow-2xs"
          />
          {searchKeyword && setSearchKeyword && (
            <button 
              type="button" 
              onClick={() => setSearchKeyword("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Action Icons: Wishlist, Cart Drawer, Auth */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Wishlist Pill */}
          <div className="relative hidden sm:flex items-center justify-center w-9 h-9 rounded-lg bg-[#F4F5F7] hover:bg-[#EAEAEA] text-[#0F2F2A] transition cursor-pointer">
            <Heart className={`w-4 h-4 ${wishlistCount > 0 ? "fill-rose-500 text-rose-500" : "text-[#0F2F2A]"}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>

          {/* Shopping Bag Trigger */}
          <button 
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-[#F4F5F7] hover:bg-[#EAEAEA] text-[#0F2F2A] px-3.5 py-2 rounded-lg transition btn-press-effect"
            aria-label="View Shopping Bag"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-[#0F2F2A]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#0F2F2A] text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            {cartTotal > 0 && (
              <span className="text-xs font-bold text-[#0F2F2A] hidden sm:inline ml-0.5">
                ৳ {cartTotal.toLocaleString()}
              </span>
            )}
          </button>

          {/* User Account / Login Link */}
          <Link
            href="/login"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4F5F7] hover:bg-[#EAEAEA] text-[#0F2F2A] text-xs font-semibold transition"
            title="Sign in or Account"
          >
            <User className="w-4 h-4 text-[#0F2F2A]" />
            <span className="hidden sm:inline">Sign In</span>
          </Link>
        </div>
      </div>

      {/* 3. Lower Row: Clean Horizontal Nav Links */}
      <div className="border-t border-slate-100 hidden lg:block">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-center gap-6 sm:gap-9 overflow-x-auto py-2.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap scrollbar-none">
          <Link href="/" className="text-[#0F2F2A] hover:text-[#2F6F4E] transition font-bold border-b-2 border-[#0F2F2A] pb-0.5">
            NEW ARRIVAL
          </Link>
          <a href="/#new-collection" className="text-slate-600 hover:text-[#0F2F2A] transition">
            MOST PICK
          </a>
          <a href="/#promo-sale" className="text-rose-600 font-bold hover:text-rose-700 transition flex items-center gap-1">
            <span>SALE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          </a>
          <button 
            onClick={() => {
              if (onSelectCategory) onSelectCategory("apparel");
              if (onSelectGender) onSelectGender("woman");
            }}
            className={`hover:text-[#0F2F2A] transition ${selectedCategory === "apparel" && genderFilter === "woman" ? "text-[#0F2F2A] font-bold" : "text-slate-600"}`}
          >
            WOMEN
          </button>
          <button 
            onClick={() => {
              if (onSelectCategory) onSelectCategory("apparel");
              if (onSelectGender) onSelectGender("men");
            }}
            className={`hover:text-[#0F2F2A] transition ${selectedCategory === "apparel" && genderFilter === "men" ? "text-[#0F2F2A] font-bold" : "text-slate-600"}`}
          >
            MEN
          </button>
          <button 
            onClick={() => {
              if (onSelectCategory) onSelectCategory("footwear");
            }}
            className={`hover:text-[#0F2F2A] transition ${selectedCategory === "footwear" ? "text-[#0F2F2A] font-bold" : "text-slate-600"}`}
          >
            SNEAKERS
          </button>
          <Link href="/stores/apex-gadgets-lab" className="text-slate-600 hover:text-[#0F2F2A] transition">
            STORE LOCATION
          </Link>
          <Link href="/about" className="text-slate-600 hover:text-[#0F2F2A] transition">
            ABOUT US
          </Link>
          <Link href="/tracking" className="text-slate-600 hover:text-[#0F2F2A] transition">
            TRACK ORDER
          </Link>
          <Link href="/contact" className="text-slate-600 hover:text-[#0F2F2A] transition">
            CONTACT US
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 animate-fade-in text-xs font-semibold uppercase tracking-wider">
          <div className="pb-3 border-b border-slate-100">
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword && setSearchKeyword(e.target.value)}
              placeholder="Search product, style, category..."
              className="w-full bg-[#F4F5F7] border border-slate-200 rounded-lg px-4 py-2 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">Home</Link>
            <a href="/#new-collection" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">Most Pick</a>
            <a href="/#promo-sale" className="p-2 hover:bg-slate-50 rounded text-rose-600 font-bold">Sale 50% Off</a>
            <Link href="/about" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">About Us</Link>
            <Link href="/tracking" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">Track Order</Link>
            <Link href="/faq" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">Help & FAQ</Link>
            <Link href="/contact" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">Contact Us</Link>
            <Link href="/login" className="p-2 hover:bg-slate-50 rounded text-[#2F6F4E]">Sign In / Register</Link>
            <Link href="/seller" className="p-2 hover:bg-slate-50 rounded text-[#0F2F2A]">Merchant Hub</Link>
          </div>
        </div>
      )}
    </header>
  );
}
