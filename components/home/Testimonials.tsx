"use client";

export default function Testimonials() {
  return (
    <section className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12 w-full font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Quote & Author */}
        <div className="lg:col-span-6 space-y-4 pr-0 lg:pr-8">
          <span className="text-xs uppercase tracking-wider text-emerald-600 font-bold block">
            Customer Experience
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-[#0F2F2A] leading-tight font-serif sm:font-sans">
            I like to order on<br />this way.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal pt-2">
            Very professional and friendly at the same time. They packed the order on schedule and the detail of their wrapping is top notch... one of my best experiences for buying online fashion items. Surely will come back for another purchase.
          </p>

          <div className="pt-4 border-t border-slate-200">
            <h4 className="font-bold text-sm text-[#0F2F2A]">Janeiba William</h4>
            <p className="text-xs text-slate-500">Fashion Enthusiast • Dhaka, Bangladesh</p>
          </div>
        </div>

        {/* Right Column: Customer Portrait in Rounded Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-lg bg-[#EAE4DC] rounded-xl overflow-hidden p-6 sm:p-8 flex items-center justify-center shadow-xs">
            <div className="w-full h-80 sm:h-96 rounded-lg overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                alt="Janeiba William"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
