import React from 'react';

export default function Footer({ setPage }) {
  return (
    <footer className="bg-[#154A72] mt-16">
      <div className="max-w-6xl mx-auto px-5 py-10 grid grid-cols-4 gap-8">
        <div>
          <div className="text-[#D4502A] text-xl font-black tracking-widest mb-1">TEAMCO</div>
          <div className="text-white/40 text-xs italic mb-3">Your on-time medical solution partner</div>
          <p className="text-white/45 text-xs leading-relaxed">
            The East Africa Medical Company Limited — supplying certified refurbished medical equipment
            to healthcare facilities across Kenya, Uganda, Tanzania, Rwanda & Ethiopia since 2010.
          </p>
        </div>
        <div>
          <h4 className="text-white/80 text-xs font-bold mb-3 pb-2 border-b border-white/10">Equipment</h4>
          {['Imaging','Laboratory','Monitoring','Surgical','Dental','Spare Parts'].map(l => (
            <button key={l} onClick={() => setPage('home')} className="block text-white/45 text-xs mb-2 hover:text-white/80 text-left">{l}</button>
          ))}
        </div>
        <div>
          <h4 className="text-white/80 text-xs font-bold mb-3 pb-2 border-b border-white/10">Company</h4>
          {['About TEAMCO','Certifications','Careers','Blog'].map(l => (
            <button key={l} onClick={() => setPage('about')} className="block text-white/45 text-xs mb-2 hover:text-white/80 text-left">{l}</button>
          ))}
        </div>
        <div>
          <h4 className="text-white/80 text-xs font-bold mb-3 pb-2 border-b border-white/10">Support</h4>
          {['Request Quote','After-Sales Service','Warranty Policy','Contact Us'].map(l => (
            <button key={l} onClick={() => setPage('contact')} className="block text-white/45 text-xs mb-2 hover:text-white/80 text-left">{l}</button>
          ))}
          <div className="mt-4 text-xs text-white/40 space-y-1">
            <p>📞 +254 700 000 000</p>
            <p>✉️ info@teamco.co.ke</p>
            <p>📍 Nairobi, Kenya</p>
          </div>
        </div>
      </div>
      <div className="bg-black/25 py-3">
        <div className="max-w-6xl mx-auto px-5 flex justify-between">
          <p className="text-white/30 text-xs">© 2026 The East Africa Medical Company Limited (TEAMCO). All rights reserved.</p>
          <p className="text-white/30 text-xs">Reg. No. CPR/2010/14872 · VAT PIN P051234567Z</p>
        </div>
      </div>
    </footer>
  );
}