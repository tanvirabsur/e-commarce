"use client";

import { useState } from "react";
import { MOCK_PRODUCTS, MOCK_STORES } from "@/lib/mock-data";
import { generateOrganizationSchema } from "@/lib/seo-config";

// Modular Reusable Components
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";
import HeroVideo from "@/components/home/HeroVideo";
import SummerArrivalBento from "@/components/home/SummerArrivalBento";
import BrowseCategories from "@/components/home/BrowseCategories";
import NewCollection from "@/components/home/NewCollection";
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
        {/* 1. Cinematic Ambient Video Hero */}
        <HeroVideo />

        {/* 2. High-End Summer Arrival Bento Grid */}
        <SummerArrivalBento />

        {/* 3. Browse Categories */}
        <BrowseCategories
          genderFilter={genderFilter}
          setGenderFilter={setGenderFilter}
        />

        {/* 4. Full-Width Runway New Collection Video & Bento */}
        <NewCollection
          products={approvedProducts}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          onAddToCart={handleAddToCart}
        />

        {/* 5. End of Season Sale Banner */}
        <PromoSaleBanner />

        {/* 6. Customer Testimonials */}
        <Testimonials />

        {/* 7. From The Blog */}
        <FromBlog />

        {/* 8. Top Verified Merchants */}
        <VerifiedMerchants stores={MOCK_STORES} />
      </main>

      {/* High-End Cinematic Ambient Video Footer */}
      <Footer onCategoryClick={(cat) => setSelectedCategory(cat)} />
    </div>
  );
}
