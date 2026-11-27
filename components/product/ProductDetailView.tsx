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
  CreditCard,
  ShoppingBag,
  Heart,
  ChevronRight,
  PackageCheck,
  Share2
} from "lucide-react";
import { Product, Store as StoreType } from "@/lib/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";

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
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      img: product.media[0]?.url || "",
    }
  ]);

  const discountPercent = product.compareAtPrice 
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const currentImage = product.media[activeImageIndex]?.url || product.media[0]?.url;

  const toggleWishlist = (id: string) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
    setToastMessage(
      wishlist.includes(id) ? "Removed from your wishlist." : "Added to your wishlist!"
    );
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = () => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + quantity } : i);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        qty: quantity,
        img: currentImage,
      }];
    });
    setToastMessage(`Added ${quantity} × "${product.name.slice(0, 22)}..." to your bag!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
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

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-8 flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
          <Link href="/" className="hover:text-[#2F6F4E] transition font-medium">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link href="/#new-collection" className="text-slate-600 hover:text-[#2F6F4E] transition font-medium">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-[#0F2F2A] font-bold truncate max-w-sm">{product.name}</span>
        </nav>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Gallery & Thumbnails (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Stage Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-white border border-slate-200/90 relative shadow-sm group flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentImage}
                alt={product.media[activeImageIndex]?.alt || product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Watermark Assurance Pill */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs text-[11px] font-bold text-[#2F6F4E] px-3.5 py-1.5 rounded-md border border-[#2F6F4E]/20 shadow-md flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2F6F4E]" />
                <span>ELYQOR VERIFIED ITEM</span>
              </div>

              {/* Discount Tag */}
              {discountPercent > 0 && (
                <div className="absolute top-4 left-4 bg-rose-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                  SAVE {discountPercent}%
                </div>
              )}

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 w-9 h-9 rounded-md bg-white/90 hover:bg-white text-[#0F2F2A] border border-slate-200/80 shadow-md flex items-center justify-center transition"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-rose-500 text-rose-500" : "text-[#0F2F2A]"}`} />
              </button>
            </div>

            {/* Thumbnails Row */}
            {product.media.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
                {product.media.map((m, idx) => (
                  <button
                    key={m.id || idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 rounded-md overflow-hidden border-2 bg-white cursor-pointer transition shrink-0 ${
                      activeImageIndex === idx 
                        ? "border-[#0F2F2A] ring-1 ring-[#0F2F2A] shadow-xs" 
                        : "border-slate-200 hover:border-slate-400 opacity-80 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.url} alt={m.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Nationwide Trust Strip Under Gallery */}
            <div className="pt-2 grid grid-cols-2 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2.5 bg-white p-3.5 rounded-lg border border-slate-200/90 shadow-2xs">
                <Truck className="w-4 h-4 text-[#2F6F4E] shrink-0" />
                <span className="leading-tight">Nationwide doorstep delivery (48-72h)</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white p-3.5 rounded-lg border border-slate-200/90 shadow-2xs">
                <RotateCcw className="w-4 h-4 text-[#2F6F4E] shrink-0" />
                <span className="leading-tight">7-Day free doorstep replacement</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Actions (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              {/* SKU & Category Strip */}
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span className="bg-[#F1F7ED] px-2 py-0.5 rounded text-[11px] font-mono font-bold text-[#2F6F4E] border border-[#2F6F4E]/20">
                  {product.sku}
                </span>
                <span>•</span>
                <span className="text-[#2F6F4E] font-semibold uppercase tracking-wider">{product.category}</span>
              </div>

              {/* Product Title */}
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2F2A] tracking-tight leading-tight font-serif sm:font-sans">
                {product.name}
              </h1>

              {/* Rating, Reviews & Live Stock */}
              <div className="flex items-center gap-4 mt-3 flex-wrap text-xs">
                <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span className="text-[#0F2F2A]">{product.rating}</span>
                </div>
                <span className="text-slate-500">
                  ({product.reviewCount} Verified Customer Reviews)
                </span>
                <span className="text-[#2F6F4E] font-bold bg-[#F1F7ED] px-3 py-1 rounded-md border border-[#2F6F4E]/30 flex items-center gap-1.5 ml-auto sm:ml-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>In Stock ({product.stock} units)</span>
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-5 rounded-lg bg-[#F1F7ED] border border-[#2F6F4E]/25 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0F2F2A]">
                ৳ {product.price.toLocaleString()}
              </span>
              {product.compareAtPrice && (
                <span className="text-base sm:text-lg text-slate-400 line-through">
                  ৳ {product.compareAtPrice.toLocaleString()}
                </span>
              )}
              <span className="text-[11px] font-bold text-[#0F2F2A] ml-auto bg-white px-3 py-1 rounded-md border border-slate-200 shadow-2xs flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2F6F4E]" />
                <span>Cash on Delivery Guaranteed</span>
              </span>
            </div>

            {/* Verified Seller Info Card */}
            <div className="p-4 rounded-lg bg-white border border-slate-200/90 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-[#F1F7ED] flex items-center justify-center text-[#2F6F4E] font-bold shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0F2F2A] text-sm flex items-center gap-1.5">
                    {product.sellerName}
                    <ShieldCheck className="w-4 h-4 text-[#2F6F4E]" />
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {store?.district ? `${store.district}, Bangladesh` : "Verified Social Commerce Merchant"}
                  </p>
                </div>
              </div>

              <Link
                href={`/stores/${product.storeSlug}`}
                className="text-xs text-[#2F6F4E] font-bold hover:underline px-3 py-1.5 rounded-md bg-[#FAFCF9] border border-slate-200"
              >
                Visit Store →
              </Link>
            </div>

            {/* Quantity Selector & Dual CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-md bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-slate-600 hover:text-black hover:bg-slate-100 transition rounded-l-md"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs font-bold text-[#0F2F2A]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-slate-600 hover:text-black hover:bg-slate-100 transition rounded-r-md"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="text-[11px] text-slate-400">Total: ৳ {(product.price * quantity).toLocaleString()}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Add to Bag */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="py-3.5 px-6 rounded-md bg-white hover:bg-slate-50 text-[#0F2F2A] border-2 border-[#0F2F2A] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 btn-press-effect"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>+ Add to Shopping Bag</span>
                </button>

                {/* Buy Now (Direct COD Checkout) */}
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="py-3.5 px-6 rounded-md bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 btn-press-effect"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Order with Cash on Delivery</span>
                </button>
              </div>
            </div>

            {/* Product Overview Description */}
            <div className="space-y-2 pt-2">
              <h3 className="font-bold text-[#0F2F2A] text-sm">Product Overview:</h3>
              <p className="text-xs text-slate-600 leading-relaxed bg-white p-4 rounded-lg border border-slate-200/90 shadow-2xs">
                {product.description}
              </p>
            </div>

            {/* Specifications List */}
            {product.features && product.features.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-bold text-[#0F2F2A] text-sm">Key Specifications:</h3>
                <ul className="space-y-2 text-xs text-slate-700 bg-white p-4 rounded-lg border border-slate-200/90 shadow-2xs">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#2F6F4E] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products / Curations Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-10 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold text-[#2F6F4E] uppercase tracking-wider">
                  Curated For You
                </span>
                <h2 className="text-2xl font-bold text-[#0F2F2A] mt-0.5">
                  You Might Also Like
                </h2>
              </div>
              <Link
                href="/#new-collection"
                className="text-xs font-bold text-[#2F6F4E] hover:underline flex items-center gap-1"
              >
                <span>View Full Collection</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200/90 rounded-lg p-4 flex flex-col justify-between shadow-2xs hover:shadow-md transition group"
                >
                  <div className="bg-[#F8F9FA] rounded-md overflow-hidden h-[240px] flex items-center justify-center relative">
                    <Link href={`/products/${item.slug}`} className="w-full h-full flex items-center justify-center">
                      <img
                        src={item.media[0]?.url}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  </div>

                  <div className="mt-3.5 flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-xs text-[#0F2F2A] group-hover:text-[#2F6F4E] transition line-clamp-1">
                        <Link href={`/products/${item.slug}`}>
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-xs font-extrabold text-[#2F6F4E] mt-0.5">
                        ৳ {item.price.toLocaleString()}
                      </p>
                    </div>

                    <Link
                      href={`/products/${item.slug}`}
                      className="text-[11px] font-bold text-[#0F2F2A] bg-slate-100 hover:bg-[#0F2F2A] hover:text-white px-3 py-1.5 rounded-md transition shadow-2xs uppercase tracking-wider"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
