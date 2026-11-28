"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Star, 
  Check, 
  Store, 
  ShoppingBag, 
  Heart, 
  ChevronRight, 
  Share2, 
  MapPin, 
  ArrowRight, 
  HelpCircle,
  ThumbsUp,
  CreditCard
} from "lucide-react";
import { Product, Store as StoreType } from "@/lib/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";
import PersonalShopperBot from "@/components/ai/PersonalShopperBot";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  store?: StoreType;
}

export default function ProductDetailView({
  product,
  relatedProducts,
  store,
}: ProductDetailViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.categorySlug === "footwear" ? "EU 42" : product.categorySlug === "apparel" ? "L" : "Standard"
  );
  const [selectedDistrict, setSelectedDistrict] = useState<string>("dhaka");
  const [activeTab, setActiveTab] = useState<"specs" | "inspection" | "shipping" | "merchant">("specs");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      img: product.media[0]?.url || "",
    },
  ]);

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const currentImage = product.media[activeImageIndex]?.url || product.media[0]?.url;

  const sizes =
    product.categorySlug === "footwear"
      ? ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44"]
      : product.categorySlug === "apparel"
      ? ["S", "M", "L", "XL", "XXL"]
      : ["Standard Fit"];

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setToastMessage(
      wishlist.includes(id) ? "Removed from your wishlist." : "Added to your wishlist!"
    );
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = () => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + quantity } : i));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: `${product.name} (${selectedSize})`,
          price: product.price,
          qty: quantity,
          img: currentImage,
        },
      ];
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    setToastMessage(`Added ${quantity} × "${product.name.slice(0, 22)}..." to your bag!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setCartOpen(true);
  };

  const handleAddProductFromBot = (p: { id: string; name: string; price: number; img?: string }) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === p.id);
      if (exists) {
        return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          id: p.id,
          name: p.name,
          price: p.price,
          qty: 1,
          img: p.img || "",
        },
      ];
    });
    setToastMessage(`Added "${p.name.slice(0, 22)}..." to your bag!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setToastMessage("Product link copied to clipboard!");
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#FAFCF9] text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      {/* Global Navbar */}
      <Navbar
        wishlistCount={wishlist.length}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
      />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-10 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#556961] flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none pb-2">
          <Link href="/" className="hover:text-[#2F6F4E] transition font-medium">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <Link href="/shop" className="hover:text-[#2F6F4E] transition font-medium">Collections</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-[#2F6F4E] transition font-medium">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <span className="text-[#0F2F2A] font-bold truncate max-w-sm">{product.name}</span>
        </nav>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* 1. Left: High-Fashion Portrait Gallery (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Stage Image (Portrait aspect 4/5) */}
            <div className="aspect-[4/5] rounded-xs overflow-hidden bg-[#F2F5F2] border border-[#E3EAE4] relative shadow-2xs group flex items-center justify-center select-none">
              <img
                src={currentImage}
                alt={product.media[activeImageIndex]?.alt || product.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Watermark Assurance Pill */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md text-[10px] font-bold text-[#2F6F4E] px-3 py-1.5 rounded-xs border border-[#2F6F4E]/20 shadow-md flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2F6F4E]" />
                <span>100% AUTHENTIC INSPECTION GUARANTEED</span>
              </div>

              {/* Discount Tag */}
              {discountPercent > 0 && (
                <div className="absolute top-4 left-4 bg-[#0F2F2A] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs shadow-md">
                  SAVE {discountPercent}%
                </div>
              )}

              {/* Action Buttons Top Right: Share & Wishlist */}
              <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                <button
                  onClick={handleShare}
                  className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F2F2A] border border-[#E0E8E1] shadow-xs flex items-center justify-center transition hover:scale-105"
                  title="Share link"
                  aria-label="Share product"
                >
                  <Share2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F2F2A] border border-[#E0E8E1] shadow-xs flex items-center justify-center transition hover:scale-105"
                  aria-label="Wishlist"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      wishlist.includes(product.id) ? "fill-rose-500 text-rose-500" : "text-gray-700"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Thumbnails Row */}
            {product.media.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
                {product.media.map((m, idx) => (
                  <button
                    key={m.id || idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-24 rounded-xs overflow-hidden border-2 bg-white cursor-pointer transition shrink-0 ${
                      activeImageIndex === idx
                        ? "border-[#0F2F2A] shadow-xs"
                        : "border-[#E0E8E1] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={m.url} alt={m.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Nationwide Trust Strip Under Gallery */}
            <div className="grid grid-cols-2 gap-3 text-xs text-[#556961] pt-1">
              <div className="flex items-center gap-2.5 bg-white p-3.5 rounded-xs border border-[#E3EAE4] shadow-2xs">
                <Truck className="w-4 h-4 text-[#2F6F4E] shrink-0" />
                <span className="leading-tight">Steadfast Nationwide COD (48-72h)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-3.5 rounded-xs border border-[#E3EAE4] shadow-2xs">
                <RotateCcw className="w-4 h-4 text-[#2F6F4E] shrink-0" />
                <span className="leading-tight">7-Day Free Doorstep Exchange</span>
              </div>
            </div>
          </div>

          {/* 2. Right: Product Details, Pricing & Buying Actions (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Header / Merchant / Rating */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <Link
                  href={`/stores/${product.storeSlug}`}
                  className="text-[#2F6F4E] font-bold uppercase tracking-wider text-xs hover:underline flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{product.sellerName}</span>
                  <span className="text-gray-400 font-normal">({store?.district || "Dhaka, BD"})</span>
                </Link>

                <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-50 px-2.5 py-1 rounded-xs border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span className="text-[#0F2F2A]">{product.rating.toFixed(1)}</span>
                  <span className="text-gray-400 font-normal">({product.reviewCount} Reviews)</span>
                </div>
              </div>

              {/* Product Title */}
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2F2A] tracking-tight leading-tight font-serif sm:font-sans">
                {product.name}
              </h1>

              {/* Live Availability Badge */}
              <div className="flex items-center gap-2 pt-0.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>In Stock • Ready for 24h Dispatch</span>
                </span>
                <span className="text-xs text-[#556961]">SKU: {product.sku}</span>
              </div>
            </div>

            {/* Pricing Canvas */}
            <div className="p-5 sm:p-6 rounded-xs bg-[#F6FAF7] border border-[#E0E8E1] space-y-2">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#0F2F2A] font-serif sm:font-sans">
                  ৳ {product.price.toLocaleString("en-BD")}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-base sm:text-lg text-gray-400 line-through">
                    ৳ {product.compareAtPrice.toLocaleString("en-BD")}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded-xs border border-emerald-200">
                    Save ৳ {(product.compareAtPrice! - product.price).toLocaleString("en-BD")} ({discountPercent}% OFF)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#556961] flex items-center gap-1.5 pt-1">
                <Check className="w-3.5 h-3.5 text-[#2F6F4E] shrink-0" />
                <span>Zero Advance Payment Required • Inspect product before paying courier cash</span>
              </p>
            </div>

            {/* Variant / Size Selector */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F2F2A] uppercase tracking-wider">
                  Select Size / Variant:
                </span>
                <span className="text-[#2F6F4E] font-bold">{selectedSize}</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 rounded-xs text-xs font-bold transition border ${
                      selectedSize === s
                        ? "bg-[#0F2F2A] text-white border-[#0F2F2A] shadow-xs"
                        : "bg-white text-[#556961] border-[#E0E8E1] hover:border-[#2F6F4E]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Dual Buying Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#0F2F2A] uppercase tracking-wider">Quantity:</span>
                <div className="flex items-center border border-[#E0E8E1] rounded-xs bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2 text-slate-600 hover:text-black hover:bg-slate-50 transition"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-xs font-bold text-[#0F2F2A]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-2 text-slate-600 hover:text-black hover:bg-slate-50 transition"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-[#556961] font-medium">
                  Subtotal: <strong>৳ {(product.price * quantity).toLocaleString("en-BD")}</strong>
                </span>
              </div>

              {/* Dual Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`py-3.5 px-6 rounded-xs border-2 border-[#0F2F2A] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                    added
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white hover:bg-[#FAFCF9] text-[#0F2F2A]"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>+ Add to Shopping Bag</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="py-3.5 px-6 rounded-xs bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Order with Cash on Delivery</span>
                </button>
              </div>
            </div>

            {/* Quick District Delivery Checker Widget */}
            <div className="p-4 rounded-xs bg-white border border-[#E3EAE4] space-y-3 shadow-2xs">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F2F2A] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#2F6F4E]" />
                  <span>Check Delivery to Your District:</span>
                </span>
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="bg-[#FAFCF9] border border-[#E0E8E1] text-xs font-semibold px-2.5 py-1 rounded-xs"
                >
                  <option value="dhaka">Dhaka Metro</option>
                  <option value="chittagong">Chittagong</option>
                  <option value="sylhet">Sylhet</option>
                  <option value="other">All Other 61 Districts</option>
                </select>
              </div>

              <div className="text-[11px] text-[#556961] flex items-center justify-between bg-[#F6FAF7] p-2.5 rounded-xs">
                <span>
                  Estimated Arrival: <strong className="text-[#0F2F2A]">{selectedDistrict === "dhaka" ? "Within 24-48 Hours" : "48-72 Hours"}</strong> via Steadfast
                </span>
                <span className="font-bold text-[#2F6F4E]">
                  {selectedDistrict === "dhaka" ? "৳ 60 (FREE over ৳1,500)" : "৳ 120"}
                </span>
              </div>
            </div>

            {/* Verified Merchant Profile Box */}
            {store && (
              <div className="p-4 rounded-xs bg-white border border-[#E3EAE4] flex items-center justify-between shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xs overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                    <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0F2F2A] text-xs sm:text-sm flex items-center gap-1.5">
                      <span>{store.name}</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    </h4>
                    <p className="text-[11px] text-[#556961]">
                      {store.district}, Bangladesh • {store.totalSales.toLocaleString()}+ orders delivered
                    </p>
                  </div>
                </div>

                <Link
                  href={`/stores/${store.slug}`}
                  className="text-xs text-[#2F6F4E] font-bold hover:underline px-3 py-1.5 rounded-xs bg-[#FAFCF9] border border-[#E0E8E1] shrink-0"
                >
                  Visit Store →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* 3. Deep Dive Information Tabs */}
        <div className="pt-8 border-t border-[#E0E8E1] space-y-6">
          {/* Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-[#E0E8E1] overflow-x-auto scrollbar-none pb-px">
            <button
              onClick={() => setActiveTab("specs")}
              className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase transition border-b-2 whitespace-nowrap ${
                activeTab === "specs"
                  ? "border-[#0F2F2A] text-[#0F2F2A]"
                  : "border-transparent text-gray-400 hover:text-[#0F2F2A]"
              }`}
            >
              Specifications & Details
            </button>
            <button
              onClick={() => setActiveTab("inspection")}
              className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase transition border-b-2 whitespace-nowrap ${
                activeTab === "inspection"
                  ? "border-[#0F2F2A] text-[#0F2F2A]"
                  : "border-transparent text-gray-400 hover:text-[#0F2F2A]"
              }`}
            >
              Doorstep Inspection Promise
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase transition border-b-2 whitespace-nowrap ${
                activeTab === "shipping"
                  ? "border-[#0F2F2A] text-[#0F2F2A]"
                  : "border-transparent text-gray-400 hover:text-[#0F2F2A]"
              }`}
            >
              Shipping & 7-Day Returns
            </button>
            {store && (
              <button
                onClick={() => setActiveTab("merchant")}
                className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase transition border-b-2 whitespace-nowrap ${
                  activeTab === "merchant"
                    ? "border-[#0F2F2A] text-[#0F2F2A]"
                    : "border-transparent text-gray-400 hover:text-[#0F2F2A]"
                }`}
              >
                About {store.name}
              </button>
            )}
          </div>

          {/* Tab Panels */}
          <div className="bg-white border border-[#E3EAE4] p-6 sm:p-8 rounded-xs shadow-2xs">
            {activeTab === "specs" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-sm text-[#0F2F2A] mb-2">Product Description</h3>
                  <p className="text-xs text-[#556961] leading-relaxed max-w-3xl">
                    {product.description}
                  </p>
                </div>

                {product.features && product.features.length > 0 && (
                  <div>
                    <h3 className="font-bold text-sm text-[#0F2F2A] mb-3">Key Features & Materials</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#556961]">
                      {product.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xs bg-[#FAFCF9] border border-[#E0E8E1]">
                          <Check className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "inspection" && (
              <div className="space-y-4 max-w-3xl text-xs text-[#556961] leading-relaxed">
                <h3 className="font-bold text-sm text-[#0F2F2A]">Our 100% Doorstep Inspection Guarantee</h3>
                <p>
                  We understand the risk of purchasing fashion and tech items from social merchants. With Elyqor, you are fully entitled to open and examine your parcel in the presence of the Steadfast delivery courier before paying cash.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs space-y-1">
                    <p className="font-bold text-[#0F2F2A]">1. Open at Door</p>
                    <p className="text-[11px]">Inspect fabric, stitching, and color in person.</p>
                  </div>
                  <div className="p-3 bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs space-y-1">
                    <p className="font-bold text-[#0F2F2A]">2. Pay Only if Satisfied</p>
                    <p className="text-[11px]">Hand over cash or scan bKash/Nagad only when pleased.</p>
                  </div>
                  <div className="p-3 bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs space-y-1">
                    <p className="font-bold text-[#0F2F2A]">3. Zero Penalty Return</p>
                    <p className="text-[11px]">Hand it back to rider immediately if not as described.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-4 max-w-3xl text-xs text-[#556961] leading-relaxed">
                <h3 className="font-bold text-sm text-[#0F2F2A]">Shipping & Doorstep Exchange Policy</h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li><strong>Dhaka City:</strong> Delivered within 24 to 48 hours via Steadfast Express.</li>
                  <li><strong>Outside Dhaka (All 63 Districts):</strong> Delivered within 48 to 72 hours.</li>
                  <li><strong>7-Day Free Replacement:</strong> If the size or fit isn&apos;t right, initiate an exchange online from our Returns portal. We pick it up directly from your door.</li>
                </ul>
              </div>
            )}

            {activeTab === "merchant" && store && (
              <div className="space-y-3 max-w-3xl text-xs text-[#556961] leading-relaxed">
                <h3 className="font-bold text-sm text-[#0F2F2A]">About {store.name}</h3>
                <p>{store.description}</p>
                <p className="pt-2 text-[11px]">
                  <strong>Workshop Address:</strong> {store.address}, {store.district}, Bangladesh.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 4. Verified Customer Reviews Strip */}
        <section className="bg-white border border-[#E3EAE4] p-6 sm:p-8 rounded-xs space-y-6 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E0E8E1] pb-4">
            <div>
              <h3 className="text-xl font-bold text-[#0F2F2A] font-serif sm:font-sans">Customer Reviews ({product.reviewCount})</h3>
              <p className="text-xs text-[#556961]">100% verified orders inspected at delivery</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-extrabold text-sm text-[#0F2F2A]">{product.rating.toFixed(1)} out of 5</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0F2F2A]">Farhan R.</span>
                <span className="text-[10px] text-gray-400">Gulshan-1, Dhaka</span>
              </div>
              <div className="flex text-amber-400 text-xs">★★★★★</div>
              <p className="text-[#556961] leading-relaxed">
                &quot;The rider waited patiently while I opened the parcel. The material quality exceeded my expectations. Outstanding service!&quot;
              </p>
            </div>

            <div className="p-4 bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0F2F2A]">Sabrina K.</span>
                <span className="text-[10px] text-gray-400">Dhanmondi, Dhaka</span>
              </div>
              <div className="flex text-amber-400 text-xs">★★★★★</div>
              <p className="text-[#556961] leading-relaxed">
                &quot;Authentic artisan product. Loved the packaging and the seamless Cash on Delivery experience.&quot;
              </p>
            </div>

            <div className="p-4 bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0F2F2A]">Tariqul I.</span>
                <span className="text-[10px] text-gray-400">Nasirabad, Chittagong</span>
              </div>
              <div className="flex text-amber-400 text-xs">★★★★★</div>
              <p className="text-[#556961] leading-relaxed">
                &quot;Delivered in Chittagong within 48 hours. Perfectly fitted and very comfortable.&quot;
              </p>
            </div>
          </div>
        </section>

        {/* 5. Related Products / Curations Section */}
        {relatedProducts.length > 0 && (
          <section className="space-y-6 pt-6">
            <div className="flex items-end justify-between border-b border-[#E0E8E1] pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2F2A] font-serif sm:font-sans">
                  You Might Also Admire
                </h2>
                <p className="text-xs text-[#556961] mt-0.5">
                  Curated companion pieces from verified Bangladeshi ateliers
                </p>
              </div>
              <Link
                href="/shop"
                className="text-xs font-bold text-[#2F6F4E] hover:underline flex items-center gap-1"
              >
                <span>Browse All Drops</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E3EAE4] hover:border-[#2F6F4E]/40 rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition flex flex-col justify-between group"
                >
                  <Link href={`/products/${item.slug}`} className="aspect-[4/5] bg-[#F2F5F2] block overflow-hidden">
                    <img
                      src={item.media[0]?.url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-4 space-y-2">
                    <p className="text-[10px] text-[#2F6F4E] font-bold uppercase truncate">{item.sellerName}</p>
                    <Link href={`/products/${item.slug}`}>
                      <h4 className="font-bold text-xs sm:text-sm text-[#0F2F2A] line-clamp-1 hover:text-[#2F6F4E]">
                        {item.name}
                      </h4>
                    </Link>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F0F4F0]">
                      <span className="font-extrabold text-xs sm:text-sm text-[#0F2F2A]">৳ {item.price.toLocaleString("en-BD")}</span>
                      <Link
                        href={`/products/${item.slug}`}
                        className="px-2.5 py-1 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-[11px] font-bold rounded-xs transition"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* AI Personal Shopper & Stylist Concierge Bot */}
      <PersonalShopperBot
        onAddToCart={handleAddProductFromBot}
        onOpenCart={() => setCartOpen(true)}
      />

      <Footer />
    </div>
  );
}
