import React from 'react';

export default function Hero({ onShop, onQuote }) {
  return (
    <section className="bg-gradient-to-br from-[#1B5E8F] to-[#154A72] py-16">
      <div className="max-w-6xl mx-auto px-5 flex gap-10 items-center">
        <div className="flex-1">
          <div className="bg-[#D4502A]/20 text-[#FFB89A] text-xs font-semibold px-3 py-1.5 rounded inline-block mb-4">
            ✓ WHO-Certified Refurbished Equipment
          </div>
          <h1 className="text-white text-4xl font-extrabold leading-tight mb-4">
            Certified Medical Equipment<br/>Delivered Across East Africa
          </h1>
          <p className="text-white/70 text-base leading-relaxed mb-6">
            Quality refurbished diagnostic and surgical equipment at 40–70% below new prices.
            Serving hospitals, clinics & NGOs in Kenya, Uganda & Tanzania.
          </p>
          <div className="flex gap-3">
            <button onClick={onShop} className="bg-[#D4502A] text-white font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
              Browse Equipment →
            </button>
            <button onClick={onQuote} className="border border-white/40 text-white font-bold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Request a Quote
            </button>
          </div>
          <div className="flex gap-8 mt-8 pt-6 border-t border-white/15">
            {[['1,200+','Equipment items'],['340+','Facilities served'],['5','Countries'],['12 mo','Avg. warranty']].map(([n,l]) => (
              <div key={l}>
                <div className="text-white text-xl font-extrabold">{n}</div>
                <div className="text-white/50 text-xs mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Hero visual */}
        <div className="w-56 shrink-0 bg-white/10 border border-white/20 rounded-2xl p-6 text-center">
          <div className="text-6xl mb-3">🩻</div>
          <div className="text-white/70 text-xs">GE Logiq E9 Ultrasound</div>
          <div className="bg-[#00897B]/30 text-[#80FFEB] text-xs px-3 py-1 rounded mt-2 inline-block font-bold">
            Grade A · In Stock
          </div>
          <div className="text-white font-extrabold text-lg mt-3">KES 580,000</div>
          <div className="text-white/40 text-xs line-through">KES 1,100,000</div>
        </div>
      </div>
    </section>
  );
}