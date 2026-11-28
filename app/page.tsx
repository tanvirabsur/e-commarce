"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { MOCK_PRODUCTS, MOCK_STORES } from "@/lib/mock-data";
import { generateOrganizationSchema } from "@/lib/seo-config";
import { Product } from "@/lib/types";

// Modular Reusable Components
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";
import QuickViewModal from "@/components/ui/QuickViewModal";
import LivePurchaseNotifier from "@/components/ui/LivePurchaseNotifier";
import PersonalShopperBot from "@/components/ai/PersonalShopperBot";
import FiverrProductListCard from "@/components/product/FiverrProductListCard";
import HeroVideo from "@/components/home/HeroVideo";
import EcomTrustStrip from "@/components/home/EcomTrustStrip";
import SummerArrivalBento from "@/components/home/SummerArrivalBento";
import BrowseCategories from "@/components/home/BrowseCategories";
import TrendingBestSellers from "@/components/home/TrendingBestSellers";
import FlashDropTimer from "@/components/home/FlashDropTimer";
import NewCollection from "@/components/home/NewCollection";
import DeliveryEstimator from "@/components/home/DeliveryEstimator";
import PromoSaleBanner from "@/components/home/PromoSaleBanner";
import Testimonials from "@/components/home/Testimonials";
import FromBlog from "@/components/home/FromBlog";
import VerifiedMerchants from "@/components/home/VerifiedMerchants";

export default function HomePage() {
  // Page States
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [genderFilter, setGenderFilter] = useState<"men" | "woman">("woman");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [wishlist, setWishlist] = useState<string[]>(["prd_08"]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "prd_07",
      name: "Casual Retro Runner Sneakers",
      price: 2450,
      qty: 1,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
    }
  ]);

  const orgSchema = generateOrganizationSchema();
  const approvedProducts = MOCK_PRODUCTS.filter(p => p.approvalStatus === "approved");

  const homeSearchResults = useMemo(() => {
    if (!searchKeyword.trim()) return [];
    const q = searchKeyword.toLowerCase();
    return approvedProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sellerName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.features && p.features.some((f) => f.toLowerCase().includes(q)))
    );
  }, [approvedProducts, searchKeyword]);

  // Handlers
  const toggleWishlist = (id: string) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: { id: string; name: string; price: number; img?: string }) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        qty: 1,
        img: product.img || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
      }];
    });
    setToastMessage(`Added "${product.name.slice(0, 24)}..." to your bag!`);
    setTimeout(() => setToastMessage(null), 3000);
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
    <div className="min-h-screen bg-white text-[#0F2F2A] flex flex-col font-sans selection:bg-[#2F6F4E] selection:text-white antialiased">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      {/* Global Navigation Bar */}
      <Navbar
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        wishlistCount={wishlist.length}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        genderFilter={genderFilter}
        onSelectGender={setGenderFilter}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Slide-out Shopping Bag Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
      />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* 1. Cinematic Ambient Video Hero (Pristine Luxury Editorial) */}
        <HeroVideo />

        {/* 2. E-Commerce Trust & Nationwide Service Guarantees */}
        <EcomTrustStrip />

        {/* 2.1 Live Fiverr-Style Search Results (Active when user types in Search Bar) */}
        {searchKeyword.trim() && (
          <section className="w-full py-10 bg-[#FAFCF9] border-b border-[#E0E8E1] animate-fade-in font-sans">
            <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E0E8E1]">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2F2A] font-serif sm:font-sans">
                    Search Results for &quot;{searchKeyword}&quot;
                  </h2>
                  <p className="text-xs text-[#556961] mt-0.5">
                    Found <strong className="text-[#0F2F2A]">{homeSearchResults.length}</strong> matching verified products in Fiverr list format
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/search?q=${encodeURIComponent(searchKeyword)}`}
                    className="text-xs font-bold text-[#2F6F4E] hover:underline"
                  >
                    Open Full Search Page →
                  </Link>
                  <button
                    onClick={() => setSearchKeyword("")}
                    className="px-3.5 py-1.5 bg-gray-200 hover:bg-gray-300 text-xs font-bold rounded-xs text-[#0F2F2A] transition"
                  >
                    Clear Search
                  </button>
                </div>
              </div>

              {homeSearchResults.length === 0 ? (
                <div className="p-10 text-center text-xs text-gray-500 bg-white border border-[#E0E8E1] rounded-xs space-y-2">
                  <p className="font-bold text-sm text-[#0F2F2A]">No products found matching &quot;{searchKeyword}&quot;</p>
                  <p>Try searching for &quot;shoe&quot;, &quot;silk&quot;, &quot;bag&quot;, &quot;polo&quot;, or &quot;audio&quot;.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {homeSearchResults.map((product) => (
                    <FiverrProductListCard
                      key={product.id}
                      product={product}
                      wishlist={wishlist}
                      toggleWishlist={toggleWishlist}
                      onAddToCart={handleAddToCart}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 3. High-End Summer Arrival Bento Grid */}
        <SummerArrivalBento />

        {/* 4. Browse Categories */}
        <BrowseCategories
          genderFilter={genderFilter}
          setGenderFilter={setGenderFilter}
        />

        {/* 5. Weekly Best Sellers & Trending E-Commerce Drops */}
        <TrendingBestSellers
          products={approvedProducts}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* 6. Live Flash Drops Urgency Deals */}
        <FlashDropTimer
          products={approvedProducts}
          onAddToCart={handleAddToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* 7. Full-Width Runway New Collection Video & Bento */}
        <NewCollection
          products={approvedProducts}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          onAddToCart={handleAddToCart}
        />

        {/* 8. Interactive Delivery & COD Estimator */}
        <DeliveryEstimator />

        {/* 9. End of Season Sale Banner */}
        <PromoSaleBanner />

        {/* 10. Customer Testimonials */}
        <Testimonials />

        {/* 11. From The Blog */}
        <FromBlog />

        {/* 12. Top Verified Merchants */}
        <VerifiedMerchants stores={MOCK_STORES} />
      </main>

      {/* Interactive Quick View Modal */}
      <QuickViewModal
        isOpen={!!quickViewProduct}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Real-time Social Proof Purchase Notifications */}
      <LivePurchaseNotifier />

      {/* AI Personal Shopper & Stylist Concierge Bot */}
      <PersonalShopperBot
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* High-End Cinematic Ambient Video Footer */}
      <Footer onCategoryClick={(cat) => setSelectedCategory(cat)} />
    </div>
  );
}
