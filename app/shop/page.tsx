"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star, ShieldCheck, Check, Search, SlidersHorizontal, ArrowUpDown, Eye } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";
import QuickViewModal from "@/components/ui/QuickViewModal";
import PersonalShopperBot from "@/components/ai/PersonalShopperBot";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Product } from "@/lib/types";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [genderFilter, setGenderFilter] = useState<"men" | "woman">("woman");
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [wishlist, setWishlist] = useState<string[]>(["prd_07", "prd_08"]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "prd_07",
      name: "Casual Retro Runner Sneakers",
      price: 2450,
      qty: 1,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    },
  ]);

  const categories = [
    { id: "all", label: "All Products" },
    { id: "footwear", label: "Sneakers & Shoes" },
    { id: "traditional-fashion", label: "Artisan Silk & Sarees" },
    { id: "apparel", label: "Designer Tops & Polos" },
    { id: "bags", label: "Canvas Bags & Totes" },
    { id: "audio", label: "Audio & Wearables" },
    { id: "organic-food", label: "Organic Gourmet" },
    { id: "home-decor", label: "Heritage Decor" },
  ];

  const approvedProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => p.approvalStatus === "approved");
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...approvedProducts];

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) =>
          p.categorySlug === selectedCategory ||
          p.category.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    // Filter by search query
    if (searchKeyword.trim()) {
      const q = searchKeyword.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sellerName.toLowerCase().includes(q)
      );
    }

    // Sort products
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [approvedProducts, selectedCategory, searchKeyword, sortBy]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: { id: string; name: string; price: number; img?: string }) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
          img: product.img || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
        },
      ];
    });

    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === product.id ? null : prev));
    }, 1800);

    setToastMessage(`Added "${product.name.slice(0, 22)}..." to your bag!`);
    setTimeout(() => setToastMessage(null), 3000);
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

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
      />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 space-y-10">
        {/* Editorial Page Header */}
        <div className="space-y-4 border-b border-[#E0E8E1] pb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F2F2A] uppercase font-serif sm:font-sans">
            Curated Collections
          </h1>
          <p className="text-xs sm:text-base text-[#556961] max-w-2xl leading-relaxed">
            Browse authentic handmade fashion, indigenous silks, and certified tech drops from verified Bangladeshi creators. Backed by doorstep open-box inspection.
          </p>

          {/* Quick Stats Bar */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#2F6F4E] font-medium">
            <span>✓ {approvedProducts.length} Verified Products</span>
            <span>✓ 100% Cash on Delivery</span>
            <span>✓ 48-72h Nationwide Delivery</span>
          </div>
        </div>

        {/* Filter and Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xs text-xs font-semibold tracking-wider transition whitespace-nowrap ${
                    isActive
                      ? "bg-[#0F2F2A] text-white shadow-xs"
                      : "bg-white border border-[#E0E8E1] text-[#556961] hover:text-[#0F2F2A] hover:border-[#2F6F4E]/40"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
            <span className="text-xs text-[#556961] font-medium hidden sm:inline">Sort By:</span>
            <div className="relative inline-block">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort products by"
                className="bg-white border border-[#E0E8E1] text-[#0F2F2A] text-xs font-semibold px-3.5 py-2 rounded-xs focus:outline-none focus:border-[#2F6F4E] cursor-pointer shadow-2xs pr-8"
              >
                <option value="featured">Featured & Best Selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#E0E8E1] rounded-xs space-y-3">
            <p className="text-lg font-bold text-[#0F2F2A]">No products found</p>
            <p className="text-xs text-gray-500">Try adjusting your search keyword or selected category.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchKeyword("");
              }}
              className="mt-3 px-5 py-2 bg-[#0F2F2A] text-white text-xs font-bold rounded-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const isAdded = justAddedId === product.id;
              const primaryImg =
                product.media.find((m) => m.isPrimary)?.url ||
                product.media[0]?.url ||
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80";

              const discountPercent = product.compareAtPrice
                ? Math.round(
                    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
                  )
                : null;

              return (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between bg-white border border-[#E3EAE4] hover:border-[#2F6F4E]/40 rounded-xs transition-all duration-300 shadow-2xs hover:shadow-md overflow-hidden"
                >
                  {/* Portrait Product Image */}
                  <div className="relative aspect-[4/5] bg-[#F2F5F2] overflow-hidden select-none">
                    <Link href={`/products/${product.slug}`} className="block w-full h-full">
                      <img
                        src={primaryImg}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                    </Link>

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
                      {discountPercent && discountPercent > 0 && (
                        <span className="bg-[#0F2F2A] text-white text-[10px] font-bold px-2 py-0.5 rounded-xs tracking-wider uppercase shadow-xs">
                          {discountPercent}% OFF
                        </span>
                      )}
                      <span className="bg-white/95 backdrop-blur-md text-[#0F2F2A] text-[10px] font-semibold px-2 py-0.5 rounded-xs shadow-2xs border border-[#E0E8E1] flex items-center gap-1 w-fit">
                        <ShieldCheck className="w-3 h-3 text-[#2F6F4E]" />
                        <span>COD</span>
                      </span>
                    </div>

                    {/* Top-Right: Quick View & Wishlist Buttons */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-white/40 flex items-center justify-center text-[#0F2F2A] hover:text-[#2F6F4E] shadow-xs hover:scale-110 active:scale-95 transition-all duration-200"
                        title="Quick View"
                        aria-label="Quick View"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-white/40 flex items-center justify-center text-[#0F2F2A] hover:text-rose-500 shadow-xs hover:scale-110 active:scale-95 transition-all duration-200"
                        aria-label="Save to Wishlist"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isWishlisted ? "fill-rose-500 text-rose-500" : "text-gray-700"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Quick Add Slide-up Button */}
                    <div className="absolute bottom-3 inset-x-3 z-10 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 sm:block">
                      <button
                        onClick={() =>
                          handleAddToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            img: primaryImg,
                          })
                        }
                        className={`w-full py-2.5 px-4 rounded-xs text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
                          isAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-white/95 hover:bg-white text-[#0F2F2A] hover:text-[#2F6F4E] backdrop-blur-md"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4 stroke-[2.5]" />
                            <span>Added to Bag</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Quick Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Metadata and Pricing */}
                  <div className="p-4 flex flex-col flex-1 justify-between space-y-3 bg-white">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <Link
                          href={`/stores/${product.storeSlug}`}
                          className="text-[#2F6F4E] font-bold uppercase tracking-wider text-[10px] hover:underline truncate max-w-[150px]"
                        >
                          {product.sellerName}
                        </Link>

                        <div className="flex items-center gap-1 text-amber-500 font-bold shrink-0">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span className="text-[11px] text-[#0F2F2A]">
                            {product.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>

                      <Link href={`/products/${product.slug}`} className="block">
                        <h3 className="font-semibold text-xs sm:text-sm text-[#0F2F2A] group-hover:text-[#2F6F4E] transition line-clamp-2 leading-snug">
                          {product.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="pt-2 border-t border-[#EEF2EF] flex items-center justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm sm:text-base font-extrabold text-[#0F2F2A]">
                            ৳ {product.price.toLocaleString("en-BD")}
                          </span>
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <span className="text-xs text-gray-400 line-through">
                              ৳ {product.compareAtPrice.toLocaleString("en-BD")}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#2F6F4E] font-medium block">
                          Open-box inspection available
                        </span>
                      </div>

                      {/* Mobile Add Button */}
                      <div className="sm:hidden">
                        <button
                          onClick={() =>
                            handleAddToCart({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              img: primaryImg,
                            })
                          }
                          className="p-2 rounded-xs bg-[#0F2F2A] text-white"
                          aria-label="Add to bag"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Interactive Quick View Modal */}
      <QuickViewModal
        isOpen={!!quickViewProduct}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* AI Personal Shopper & Stylist Concierge Bot */}
      <PersonalShopperBot
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      <Footer onCategoryClick={(cat) => setSelectedCategory(cat)} />
    </div>
  );
}
