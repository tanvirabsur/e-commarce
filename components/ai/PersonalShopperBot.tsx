"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  X, 
  Send, 
  ShoppingBag, 
  ShieldCheck, 
  Bot, 
  User, 
  RotateCcw, 
  ArrowRight, 
  Check, 
  ChevronDown, 
  Maximize2, 
  Minimize2 
} from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Product } from "@/lib/types";
import { aiShopperApi } from "@/lib/api-client";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  suggestedProducts?: Product[];
  timestamp: string;
}

interface PersonalShopperBotProps {
  onAddToCart: (product: { id: string; name: string; price: number; img?: string }) => void;
  onOpenCart?: () => void;
}

export default function PersonalShopperBot({ onAddToCart, onOpenCart }: PersonalShopperBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting: Message = {
    id: "msg_init",
    sender: "bot",
    text: "Hello! I am your Elyqor AI Personal Shopper & Stylist. Tell me your occasion, style preference, or budget (e.g. 'Looking for a wedding silk saree under 7000' or 'Casual sneakers for daily walk'), and I will curate the best verified artisan pieces for you.",
    timestamp: "Just now",
  };

  const [messages, setMessages] = useState<Message[]>([initialGreeting]);

  const quickPrompts = [
    "Wedding & Festive Silk Saree",
    "Casual Running Sneakers under ৳3,000",
    "Minimalist Canvas Work Tote",
    "Wireless Noise-Cancelling Earbuds",
    "Pure Sundarbans Raw Honey Gift",
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  // AI Recommendation Matcher
  const analyzeBrief = (query: string): { replyText: string; matchedProducts: Product[] } => {
    const q = query.toLowerCase();
    const isBengali = /[\u0980-\u09FF]|khujchi|dorkar|chai|dam|koto|bhalo|lagbe|kono|bhai|shunder|kena|dekhaw|dekhane/i.test(query);

    let budget: number | null = null;
    const numMatch = q.match(/(\d{3,5})/);
    if (numMatch) {
      budget = parseInt(numMatch[1], 10);
    }

    let matches: Product[] = [];

    // Category / Keyword matching
    if (q.includes("saree") || q.includes("silk") || q.includes("shari") || q.includes("wedding") || q.includes("festive") || q.includes("biye") || q.includes("jamdani")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "traditional-fashion" || p.id === "prd_03");
    } else if (q.includes("shoe") || q.includes("sneaker") || q.includes("runner") || q.includes("juta") || q.includes("footwear") || q.includes("walk")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "footwear" || p.id === "prd_07");
    } else if (q.includes("bag") || q.includes("tote") || q.includes("leather") || q.includes("shopper") || q.includes("canvas")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "bags" || p.id === "prd_09");
    } else if (q.includes("audio") || q.includes("earbud") || q.includes("earphone") || q.includes("headphone") || q.includes("anc") || q.includes("gadget") || q.includes("smartwatch") || q.includes("watch")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "audio" || p.id === "prd_01" || p.id === "prd_02");
    } else if (q.includes("polo") || q.includes("shirt") || q.includes("tee") || q.includes("top") || q.includes("apparel") || q.includes("cloth") || q.includes("jama")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "apparel" || p.id === "prd_08" || p.id === "prd_10");
    } else if (q.includes("honey") || q.includes("organic") || q.includes("food") || q.includes("modhu") || q.includes("sundarban")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "organic-food" || p.id === "prd_04");
    } else if (q.includes("lamp") || q.includes("decor") || q.includes("brass") || q.includes("home")) {
      matches = MOCK_PRODUCTS.filter(p => p.categorySlug === "home-decor" || p.id === "prd_06");
    } else {
      // General match based on text
      matches = MOCK_PRODUCTS.filter(p => 
        p.approvalStatus === "approved" && (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        )
      );
    }

    // Fallback if empty
    if (matches.length === 0) {
      matches = MOCK_PRODUCTS.filter(p => p.approvalStatus === "approved").slice(0, 3);
    }

    // Apply budget filter if extracted
    if (budget) {
      const budgetMatches = matches.filter(p => p.price <= budget!);
      if (budgetMatches.length > 0) {
        matches = budgetMatches;
      }
    }

    const finalPicks = matches.slice(0, 3);

    // Generate Contextual Response Text
    let replyText = "";
    if (isBengali) {
      if (budget) {
        replyText = `আপনার বাজেট ৳${budget.toLocaleString("en-BD")}-এর মধ্যে আমাদের সেরা ভেরিফাইড আর্টিসান কালেকশন থেকে এগুলো বাছাই করেছি। প্রতিটি প্রোডাক্টে ডেলিভারির সময় প্যাকেট খুলে চেক করার (Open-box inspection) সুবিধা রয়েছে:`;
      } else {
        replyText = `আপনার রিকোয়ারমেন্ট অনুযায়ী আমাদের ভেরিফাইড সেলারদের সেরা রেটেড ক্রিয়েশনগুলো সাজেস্ট করছি। পছন্দ হলে সরাসরি ব্যাগ-এ অ্যাড করতে পারেন:`;
      }
    } else {
      if (budget) {
        replyText = `Within your budget of ৳${budget.toLocaleString("en-BD")}, I recommend these handcrafted pieces from certified Bangladeshi ateliers. Each order includes doorstep open-box inspection:`;
      } else {
        replyText = `Based on your style brief, here are the highest-rated verified artisan items curated specifically for you. You can inspect any piece before making Cash on Delivery payment:`;
      }
    }

    return { replyText, matchedProducts: finalPicks };
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: `usr_${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: "Just now",
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Connect to Live Backend REST API
      const res = await aiShopperApi.chat(query);
      if (res.success && res.data && res.data.message) {
        const botMsg: Message = {
          id: `bot_${Date.now()}`,
          sender: "bot",
          text: res.data.message,
          suggestedProducts: res.data.suggestedProducts as any,
          timestamp: "Just now",
        };
        setIsTyping(false);
        setMessages(prev => [...prev, botMsg]);
        return;
      }
    } catch {
      // Graceful offline fallback below
    }

    // Local Client Fallback Analyzer
    setTimeout(() => {
      const { replyText, matchedProducts } = analyzeBrief(query);
      const botMsg: Message = {
        id: `bot_${Date.now()}`,
        sender: "bot",
        text: replyText,
        suggestedProducts: matchedProducts,
        timestamp: "Just now",
      };
      setIsTyping(false);
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const handleProductAdd = (product: Product) => {
    const img = product.media.find(m => m.isPrimary)?.url || product.media[0]?.url;
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: img,
    });
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1800);
  };

  const resetChat = () => {
    setMessages([initialGreeting]);
  };

  return (
    <>
      {/* 1. Floating Launcher Button (Bottom Right) */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 animate-fade-in font-sans">
          <button
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            className="flex items-center gap-2.5 bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group border border-emerald-500/30"
            aria-label="Open AI Personal Stylist"
          >
            <div className="w-7 h-7 rounded-full bg-emerald-400 text-black flex items-center justify-center font-bold text-xs shadow-xs animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-left pr-1">
              <p className="text-xs font-extrabold tracking-tight">AI Personal Stylist</p>
              <p className="text-[10px] text-emerald-300 font-medium leading-none">Find perfect products</p>
            </div>
          </button>
        </div>
      )}

      {/* 2. Chat Window Container */}
      {isOpen && (
        <div
          className={`fixed bottom-5 right-5 z-50 w-full sm:w-[420px] bg-white border border-[#E0E8E1] rounded-xs shadow-2xl overflow-hidden flex flex-col font-sans transition-all duration-300 ${
            isMinimized ? "h-16" : "h-[580px] max-h-[85vh]"
          }`}
        >
          {/* Header */}
          <div className="p-3.5 bg-[#0F2F2A] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-400 text-black flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-xs tracking-tight">Elyqor AI Stylist</h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <p className="text-[10px] text-emerald-300">Personal Artisan Concierge</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-white/70">
              <button
                onClick={resetChat}
                className="p-1 hover:text-white hover:bg-white/10 rounded transition"
                title="Restart chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 hover:text-white hover:bg-white/10 rounded transition"
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:text-white hover:bg-white/10 rounded transition"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Message Feed */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FAFCF9] text-xs">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.sender === "bot" && (
                      <div className="w-6 h-6 rounded-full bg-[#0F2F2A] text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-xs p-3 space-y-2 leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[#0F2F2A] text-white"
                          : "bg-white text-[#0F2F2A] border border-[#E3EAE4] shadow-2xs"
                      }`}
                    >
                      <p>{msg.text}</p>

                      {/* Embedded Product Suggestion Cards */}
                      {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                        <div className="pt-2 space-y-2">
                          {msg.suggestedProducts.map((p) => {
                            const img = p.media.find(m => m.isPrimary)?.url || p.media[0]?.url;
                            const isAdded = addedProductId === p.id;

                            return (
                              <div
                                key={p.id}
                                className="bg-[#FAFCF9] border border-[#E0E8E1] rounded-xs p-2.5 flex items-center justify-between gap-2.5 hover:border-[#2F6F4E]/40 transition group"
                              >
                                <img
                                  src={img}
                                  alt={p.name}
                                  className="w-12 h-12 rounded-xs object-cover bg-gray-100 shrink-0"
                                />

                                <div className="flex-1 min-w-0 text-[11px]">
                                  <Link
                                    href={`/products/${p.slug}`}
                                    className="font-bold text-[#0F2F2A] hover:text-[#2F6F4E] block truncate"
                                  >
                                    {p.name}
                                  </Link>
                                  <p className="text-[10px] text-gray-500">by {p.sellerName}</p>
                                  <p className="font-extrabold text-[#2F6F4E] mt-0.5 font-serif sm:font-sans">
                                    ৳ {p.price.toLocaleString("en-BD")}
                                  </p>
                                </div>

                                <button
                                  onClick={() => handleProductAdd(p)}
                                  className={`p-2 rounded-xs transition shrink-0 ${
                                    isAdded
                                      ? "bg-emerald-600 text-white"
                                      : "bg-[#0F2F2A] hover:bg-[#2F6F4E] text-white"
                                  }`}
                                  title="Add to Shopping Bag"
                                >
                                  {isAdded ? (
                                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                  ) : (
                                    <ShoppingBag className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {msg.sender === "user" && (
                      <div className="w-6 h-6 rounded-full bg-[#2F6F4E] text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing Animation */}
                {isTyping && (
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <div className="w-6 h-6 rounded-full bg-[#0F2F2A] text-emerald-400 flex items-center justify-center text-[10px]">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="bg-white border border-[#E3EAE4] px-3 py-2 rounded-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce delay-100"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce delay-200"></span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Chips (When few messages) */}
              <div className="p-2.5 bg-white border-t border-[#EAEFEA] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <span className="text-[10px] text-gray-400 uppercase font-bold shrink-0">Try:</span>
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(prompt)}
                    className="px-2.5 py-1 bg-[#FAFCF9] hover:bg-[#EBF3ED] text-[#2F6F4E] border border-[#E0E8E1] rounded-xs text-[11px] whitespace-nowrap transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="p-3 bg-white border-t border-[#E0E8E1] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe what you need (e.g. Silk saree under 7000)..."
                  className="flex-1 bg-[#FAFCF9] border border-[#E0E8E1] px-3 py-2 rounded-xs text-xs text-[#0F2F2A] placeholder:text-gray-400 focus:outline-none focus:border-[#2F6F4E]"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 bg-[#0F2F2A] hover:bg-[#2F6F4E] disabled:opacity-40 text-white rounded-xs transition shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
