import React from 'react';

export default function Navbar({ cartCount, setPage, currentPage }) {
  const links = [
    { id: 'home',    label: 'Home' },
    { id: 'home',    label: 'Equipment' },
    { id: 'home',    label: 'Spare Parts' },
    { id: 'about',   label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Topbar */}
      <div className="bg-[#154A72] text-white/60 text-xs py-1.5">
        <div className="max-w-6xl mx-auto px-5 flex justify-between">
          <span>📍 Nairobi, Kenya | +254 700 000 000 | info@teamco.co.ke</span>
          <span>Mon–Fri 8AM–6PM · Sat 9AM–2PM</span>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-[#1B5E8F] sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-5 flex items-center gap-4 py-2">
          {/* Logo */}
          <button onClick={() => setPage('home')} className="flex items-center gap-3 shrink-0">
            <svg width="48" height="48" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="nm" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#eef2f4"/>
                  <stop offset="50%" stopColor="#c8d2d8"/>
                  <stop offset="100%" stopColor="#8899aa"/>
                </radialGradient>
                <path id="nta" d="M 13,100 A 87,87 0 1,1 187,100"/>
                <path id="nba" d="M 20,120 A 82,82 0 0,0 180,120"/>
              </defs>
              <circle cx="100" cy="100" r="99" fill="#6a8090"/>
              <circle cx="100" cy="100" r="97" fill="url(#nm)"/>
              <circle cx="100" cy="100" r="90" fill="none" stroke="#8090a0" strokeWidth="1" opacity="0.6"/>
              <text fontSize="11.8" fill="#1B3D6E" fontFamily="Arial,sans-serif" fontWeight="700" letterSpacing="0.4">
                <textPath href="#nta" startOffset="3.5%">The East Africa Medical Company Limited</textPath>
              </text>
              <path d="M 83,22 L 89,18 L 97,19 L 105,17 L 113,20 L 120,18 L 129,23 L 135,30 L 139,38 L 141,46 L 143,54 L 149,62 L 151,72 L 147,80 L 141,86 L 137,94 L 139,102 L 133,110 L 125,118 L 119,128 L 113,138 L 107,146 L 100,154 L 93,146 L 87,136 L 79,126 L 71,118 L 63,110 L 57,102 L 55,94 L 59,86 L 57,78 L 59,70 L 63,62 L 61,54 L 59,46 L 61,38 L 65,30 L 71,23 Z"
                fill="rgba(27,61,110,0.08)" stroke="#1B3D6E" strokeWidth="2.6" strokeLinejoin="round"/>
              <path d="M 61,70 L 100,63 L 139,67" fill="none" stroke="#1B3D6E" strokeWidth="1.3" opacity="0.5"/>
              <path d="M 59,102 L 100,97 L 141,104" fill="none" stroke="#1B3D6E" strokeWidth="1.3" opacity="0.5"/>
              <path d="M55,56 C55,70 61,77 67,82 C73,87 77,92 77,103 C77,115 69,123 61,125" fill="none" stroke="#8fa0b0" strokeWidth="3.8" strokeLinecap="round"/>
              <path d="M63,52 C65,66 69,74 69,84 C69,95 67,103 67,111" fill="none" stroke="#8fa0b0" strokeWidth="3.8" strokeLinecap="round"/>
              <circle cx="61" cy="128" r="10" fill="rgba(140,160,176,0.3)" stroke="#8090a0" strokeWidth="3"/>
              <circle cx="55" cy="53" r="4.5" fill="none" stroke="#8090a0" strokeWidth="2"/>
              <circle cx="63" cy="49" r="4.5" fill="none" stroke="#8090a0" strokeWidth="2"/>
              <text x="104" y="127" textAnchor="middle" fontSize="30" fontWeight="900" fill="#B5621E" fontFamily="Arial Black,Arial,sans-serif" letterSpacing="2.5">TEAMCO</text>
              <text x="104" y="138" textAnchor="middle" fontSize="7" fill="#1B3D6E" fontFamily="Arial,sans-serif">The East Africa Medical Company Limited</text>
              <text fontSize="11" fill="#1B3D6E" fontFamily="Arial,sans-serif" fontWeight="600" fontStyle="italic" letterSpacing="0.4">
                <textPath href="#nba" startOffset="7%">Your on-time medical solution partner</textPath>
              </text>
              <circle cx="100" cy="100" r="97" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
            </svg>
            <div>
              <div className="text-[#D4502A] text-lg font-black tracking-widest">TEAMCO</div>
              <div className="text-white/50 text-xs italic">Your on-time medical solution partner</div>
            </div>
          </button>

          {/* Links */}
          <div className="flex flex-1 ml-4">
            {links.map((l, i) => (
              <button key={i} onClick={() => setPage(l.id)}
                className={`text-sm px-3 py-4 border-b-2 transition-colors ${
                  currentPage === l.id
                    ? 'text-white border-[#D4502A]'
                    : 'text-white/75 border-transparent hover:text-white'
                }`}>{l.label}</button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 items-center">
            <button onClick={() => setPage('cart')} className="relative text-white/85 text-sm hover:text-white">
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#D4502A] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
              )}
            </button>
            <button onClick={() => setPage('contact')}
              className="bg-[#D4502A] text-white text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90">
              Request Quote
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}