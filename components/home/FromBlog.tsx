"use client";

export default function FromBlog() {
  return (
    <section className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 w-full border-t border-slate-100 font-sans">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2F2A] mb-8">
        From The Blog
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Photo 1: Clothes Rack */}
        <div className="md:col-span-4 rounded-lg overflow-hidden h-[340px] shadow-2xs group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80"
            alt="Clothes collection styling"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Photo 2: Woman in Trench Coat */}
        <div className="md:col-span-3 rounded-lg overflow-hidden h-[340px] shadow-2xs group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=800&q=80"
            alt="Street style combination"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Article Text Card */}
        <div className="md:col-span-5 bg-white border border-slate-200/80 rounded-lg p-8 flex flex-col justify-between shadow-2xs">
          <div>
            <h3 className="text-2xl sm:text-3xl font-normal text-[#0F2F2A] tracking-tight leading-snug font-serif sm:font-sans">
              How to combine your daily outfit to look fresh and cool
            </h3>
            <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Maybe you don&apos;t need to buy new clothes to have a fresh-looking outfit everyday. What you need is to combine your existing wardrobe pieces with intention. Mix and match is the key.
            </p>
          </div>

          <div className="pt-6">
            <button 
              onClick={() => alert("Editorial article: 'Mastering Capsule Wardrobes & Bangladesh Handlooms'")}
              className="border border-[#0F2F2A] hover:bg-[#0F2F2A] hover:text-white text-[#0F2F2A] text-xs font-bold px-6 py-2.5 rounded-md transition uppercase tracking-wider"
            >
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
