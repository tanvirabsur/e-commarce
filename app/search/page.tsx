"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, LayoutList, LayoutGrid, SlidersHorizontal, ArrowUpDown, X, ShieldCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import CartDrawer, { CartItem } from "@/components/ui/CartDrawer";
import QuickViewModal from "@/components/ui/QuickViewModal";
import FiverrProductListCard from "@/components/product/FiverrProductListCard";
import PersonalShopperBot from "@/components/ai/PersonalShopperBot";
import { searchApi } from "@/lib/api-client";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Product } from "@/lib/types";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState<"all" | "under-1500" | "1500-3000" | "above-3000">("all");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [sortBy, setSortBy] = useState<"relevance" | "price-asc" | "price-desc" | "rating">("relevance");
  const [wishlist, setWishlist] = useState<string[]>(["prd_07"]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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
    { id: "all", label: "All Categories" },
    { id: "footwear", label: "Sneakers & Footwear" },
    { id: "traditional-fashion", label: "Artisan Silk & Sarees" },
    { id: "apparel", label: "Apparel & Tops" },
    { id: "bags", label: "Canvas Bags & Totes" },
    { id: "audio", label: "Audio & Wearables" },
    { id: "organic-food", label: "Organic Gourmet" },
  ];

  const approvedProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => p.approvalStatus === "approved");
  }, []);

  const searchResults = useMemo(() => {
    let result = [...approvedProducts];

    // Query filter
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sellerName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.features && p.features.some((f) => f.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) =>
          p.categorySlug === selectedCategory ||
          p.category.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    // Price range filter
    if (priceRange === "under-1500") {
      result = result.filter((p) => p.price < 1500);
    } else if (priceRange === "1500-3000") {
      result = result.filter((p) => p.price >= 1500 && p.price <= 3000);
    } else if (priceRange === "above-3000") {
      result = result.filter((p) => p.price > 3000);
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [approvedProducts, query, selectedCategory, priceRange, sortBy]);

  const [serverResults, setServerResults] = useState<Product[] | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchApi() {
      try {
        const res = await searchApi.search({
          q: query,
          category: selectedCategory,
          priceRange,
          viewMode,
          sortBy,
        });
        if (active && res.success && res.data?.results) {
          setServerResults(res.data.results);
        }
      } catch {
        // Fallback to local
      }
    }
    fetchApi();
    return () => {
      active = false;
    };
  }, [query, selectedCategory, priceRange, viewMode, sortBy]);

  const displayedResults = serverResults || searchResults;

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
    setToastMessage(`Added "${product.name.slice(0, 24)}..." to bag!`);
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
        searchKeyword={query}
        setSearchKeyword={setQuery}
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

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-12 space-y-8">
        {/* Search Results Header */}
        <div className="space-y-4 border-b border-[#E0E8E1] pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#556961]">
                Search results for{" "}
                <span className="font-bold text-[#0F2F2A]">
                  &quot;{query || "All Products"}&quot;
                </span>
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2F2A] tracking-tight font-serif sm:font-sans mt-0.5">
                {displayedResults.length} Verified Products Found
              </h1>
            </div>

            {/* View Mode Switcher: List vs Grid */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="text-xs text-[#556961] font-semibold hidden sm:inline">View:</span>
              <div className="flex items-center bg-white border border-[#E0E8E1] rounded-xs p-1 shadow-2xs">
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-3 py-1.5 rounded-xs text-xs font-bold flex items-center gap-1.5 transition ${
                    viewMode === "list"
                      ? "bg-[#0F2F2A] text-white shadow-xs"
                      : "text-[#556961] hover:text-[#0F2F2A]"
                  }`}
                  title="Fiverr List View"
                >
                  <LayoutList className="w-3.5 h-3.5" />
                  <span>List View</span>
                </button>

                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1.5 rounded-xs text-xs font-bold flex items-center gap-1.5 transition ${
                    viewMode === "grid"
                      ? "bg-[#0F2F2A] text-white shadow-xs"
                      : "text-[#556961] hover:text-[#0F2F2A]"
                  }`}
                  title="Card Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Grid View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Fiverr-Style Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xs text-xs font-semibold tracking-wider transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#0F2F2A] text-white shadow-xs"
                    : "bg-white border border-[#E0E8E1] text-[#556961] hover:text-[#0F2F2A] hover:border-[#2F6F4E]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Secondary Filter Bar: Price & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {/* Price Pills */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[#556961] font-medium mr-1">Budget:</span>
              <button
                onClick={() => setPriceRange("all")}
                className={`px-2.5 py-1 rounded-xs transition ${
                  priceRange === "all" ? "bg-[#2F6F4E] text-white font-bold" : "bg-gray-100 text-[#556961] hover:bg-gray-200"
                }`}
              >
                Any Price
              </button>
              <button
                onClick={() => setPriceRange("under-1500")}
                className={`px-2.5 py-1 rounded-xs transition ${
                  priceRange === "under-1500" ? "bg-[#2F6F4E] text-white font-bold" : "bg-gray-100 text-[#556961] hover:bg-gray-200"
                }`}
              >
                Under ৳1,500
              </button>
              <button
                onClick={() => setPriceRange("1500-3000")}
                className={`px-2.5 py-1 rounded-xs transition ${
                  priceRange === "1500-3000" ? "bg-[#2F6F4E] text-white font-bold" : "bg-gray-100 text-[#556961] hover:bg-gray-200"
                }`}
              >
                ৳1,500 – ৳3,000
              </button>
              <button
                onClick={() => setPriceRange("above-3000")}
                className={`px-2.5 py-1 rounded-xs transition ${
                  priceRange === "above-3000" ? "bg-[#2F6F4E] text-white font-bold" : "bg-gray-100 text-[#556961] hover:bg-gray-200"
                }`}
              >
                Above ৳3,000
              </button>
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#556961] font-medium">Sort by:</span>
              <div className="relative inline-block">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label="Sort products by"
                  className="bg-white border border-[#E0E8E1] text-[#0F2F2A] font-semibold px-3 py-1.5 rounded-xs focus:outline-none focus:border-[#2F6F4E] cursor-pointer pr-7"
                >
                  <option value="relevance">Most Relevant</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ArrowUpDown className="w-3 h-3 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Results Container */}
        {displayedResults.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#E0E8E1] rounded-xs space-y-4">
            <Search className="w-12 h-12 text-gray-300 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0F2F2A]">
                No products found matching &quot;{query}&quot;
              </h3>
              <p className="text-xs text-[#556961] max-w-sm mx-auto">
                Try searching with broader terms like &quot;shoes&quot;, &quot;silk&quot;, &quot;bag&quot;, &quot;polo&quot;, or &quot;audio&quot;.
              </p>
            </div>
            <button
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setPriceRange("all");
              }}
              className="px-6 py-2 bg-[#0F2F2A] text-white text-xs font-bold uppercase tracking-wider rounded-xs"
            >
              Clear Search & Show All
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* Fiverr-Style Horizontal List View */
          <div className="space-y-4">
            {displayedResults.map((product) => (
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
        ) : (
          /* Grid View */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayedResults.map((product) => {
              const primaryImg =
                product.media.find((m) => m.isPrimary)?.url ||
                product.media[0]?.url ||
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80";

              return (
                <div
                  key={product.id}
                  className="bg-white border border-[#E3EAE4] hover:border-[#2F6F4E]/40 rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <Link href={`/products/${product.slug}`} className="aspect-[4/5] bg-gray-50 block overflow-hidden">
                    <img
                      src={primaryImg}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </Link>

                  <div className="p-4 space-y-2">
                    <p className="text-[10px] text-[#2F6F4E] font-bold uppercase">{product.sellerName}</p>
                    <Link href={`/products/${product.slug}`}>
                      <h4 className="font-bold text-xs sm:text-sm text-[#0F2F2A] line-clamp-1 hover:text-[#2F6F4E]">
                        {product.name}
                      </h4>
                    </Link>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F0F4F0]">
                      <span className="font-extrabold text-sm text-[#0F2F2A]">৳ {product.price.toLocaleString("en-BD")}</span>
                      <button
                        onClick={() => handleAddToCart({ id: product.id, name: product.name, price: product.price, img: primaryImg })}
                        className="px-3 py-1 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white text-xs font-bold rounded-xs"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Quick View Modal */}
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

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAFCF9] flex items-center justify-center text-xs font-bold text-[#0F2F2A]">
          Loading search results...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
