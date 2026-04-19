import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';

// ── Product Data ──────────────────────────────────────────
export const PRODUCTS = [
  { id: 1, name: 'GE Logiq E9 Ultrasound Machine',         brand: 'GE Healthcare', model: 'GE-LOGIQ-E9',     cat: 'imaging',    emoji: '🩻', grade: 'A', price: 580000, oldPrice: 1100000, inStock: true,  isNew: true  },
  { id: 2, name: 'Philips IntelliVue MX450 Monitor',       brand: 'Philips',       model: 'PHL-MX450',       cat: 'monitoring', emoji: '🫀', grade: 'A', price: 210000, oldPrice:  440000, inStock: true,  isNew: false },
  { id: 3, name: 'Siemens ADVIA 2120i Haematology Analyser',brand: 'Siemens',      model: 'SIE-ADVIA-2120i', cat: 'laboratory', emoji: '🔬', grade: 'B', price: 320000, oldPrice:  700000, inStock: true,  isNew: false },
  { id: 4, name: 'Dräger Evita XL ICU Ventilator',         brand: 'Dräger',        model: 'DRG-EVITA-XL',    cat: 'surgical',   emoji: '💨', grade: 'A', price: 490000, oldPrice:  980000, inStock: true,  isNew: false },
  { id: 5, name: 'Mindray DC-70 Ultrasound System',        brand: 'Mindray',       model: 'MR-DC70',         cat: 'imaging',    emoji: '🩻', grade: 'A', price: 420000, oldPrice:  850000, inStock: true,  isNew: true  },
  { id: 6, name: 'Spacelabs 91369 Holter Monitor',         brand: 'Spacelabs',     model: 'SL-91369',        cat: 'monitoring', emoji: '❤️', grade: 'A', price:  95000, oldPrice:  220000, inStock: true,  isNew: false },
  { id: 7, name: 'Stryker System 7 Sagittal Saw',          brand: 'Stryker',       model: 'STR-SYS7-SAG',    cat: 'surgical',   emoji: '⚕️', grade: 'A', price: 185000, oldPrice:  380000, inStock: false, isNew: false },
  { id: 8, name: 'Roche Cobas C311 Chemistry Analyser',    brand: 'Roche',         model: 'RO-COBAS-C311',   cat: 'laboratory', emoji: '🧪', grade: 'B', price: 275000, oldPrice:  600000, inStock: true,  isNew: false },
];

export const fmt = n => 'KES ' + n.toLocaleString('en-KE');

// ── Cart Context ──────────────────────────────────────────
export const CartContext = React.createContext(null);

function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };
  const removeFromCart = id => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const clearCart = () => setCart([]);

  return { cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount, clearCart };
}

// ── Pages ─────────────────────────────────────────────────
function HomePage({ addToCart }) {
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('all');

  const cats = [
    { id: 'all', label: 'All', icon: '🏥' },
    { id: 'imaging', label: 'Imaging', icon: '🩻', count: 187 },
    { id: 'laboratory', label: 'Laboratory', icon: '🔬', count: 214 },
    { id: 'monitoring', label: 'Monitoring', icon: '🫀', count: 156 },
    { id: 'surgical', label: 'Surgical', icon: '⚕️', count: 98 },
    { id: 'dental', label: 'Dental', icon: '🦷', count: 73 },
  ];

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === 'all' || p.cat === activeCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main>
      {/* Search */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-6xl mx-auto px-5 flex gap-3 items-center flex-wrap">
          <input
            className="flex-1 border border-blue-200 rounded-lg px-4 py-2 text-sm min-w-[200px] outline-none focus:border-[#1B5E8F]"
            placeholder="Search by name, brand or model…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {cats.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                activeCat === c.id
                  ? 'bg-[#1B5E8F] text-white border-[#1B5E8F]'
                  : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
              }`}
            >{c.icon} {c.label}</button>
          ))}
        </div>
      </div>

      {/* Trust bar */}
      <div className="bg-orange-50 border-b border-orange-200 py-2">
        <div className="max-w-6xl mx-auto px-5 flex gap-6 flex-wrap">
          {['WHO-compliant refurbishment','12-month warranty','Nairobi delivery 3–5 days','M-Pesa & invoicing','After-sales support'].map(t => (
            <div key={t} className="flex items-center gap-2 text-xs text-gray-600">
              <div className="w-2 h-2 rounded-full bg-[#D4502A]" />{t}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-10">
        {/* Categories */}
        <div className="mb-10">
          <h2 className="section-title mb-5">Shop by Category</h2>
          <div className="grid grid-cols-6 gap-3">
            {cats.filter(c => c.id !== 'all').map(c => (
              <div
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center cursor-pointer hover:bg-blue-100 hover:-translate-y-1 transition-all"
              >
                <div className="text-3xl mb-2">{c.icon}</div>
                <div className="text-xs font-bold">{c.label}</div>
                <div className="text-xs text-gray-400 mt-1">{c.count} items</div>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="section-title">
            {activeCat === 'all' ? 'Featured Equipment' : cats.find(c=>c.id===activeCat)?.label}
            <span className="text-sm font-normal text-gray-400 ml-2">({filtered.length} items)</span>
          </h2>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">No equipment found. Try a different search.</div>
        )}
      </div>
    </main>
  );
}

function ProductCard({ product: p, addToCart }) {
  return (
    <div className="card">
      <div className="bg-blue-50 h-40 flex items-center justify-center text-5xl relative">
        {p.emoji}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {p.isNew && <span className="badge-blue">New In</span>}
        </div>
        <div className="absolute top-2 right-2">
          <span className={p.grade === 'A' ? 'badge-green' : 'badge-copper'}>Grade {p.grade}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="text-xs text-gray-400 uppercase tracking-wide">{p.brand}</div>
        <div className="font-bold text-sm mt-1 leading-snug">{p.name}</div>
        <div className="text-xs text-gray-300 mt-1">{p.model}</div>
        <div className="mt-3">
          <span className="text-lg font-extrabold text-[#1B5E8F]">{fmt(p.price)}</span>
          <span className="text-xs text-gray-300 line-through ml-2">{fmt(p.oldPrice)}</span>
        </div>
        <div className="flex gap-2 mt-3">
          {p.inStock
            ? <button onClick={() => addToCart(p)} className="btn-primary text-xs py-2 px-3 flex-1">Add to Cart</button>
            : <button disabled className="btn-outline text-xs py-2 px-3 flex-1 opacity-50 cursor-not-allowed">Out of Stock</button>}
          <button className="btn-outline text-xs py-2 px-3">Details</button>
        </div>
      </div>
    </div>
  );
}

function CartPage({ cart, updateQty, removeFromCart, cartTotal, setPage }) {
  if (cart.length === 0) return (
    <div className="max-w-6xl mx-auto px-5 py-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="text-xl font-bold text-gray-500 mb-4">Your cart is empty</h2>
      <button onClick={() => setPage('home')} className="btn-primary">Browse Equipment</button>
    </div>
  );
  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <h2 className="text-2xl font-bold text-[#1B5E8F] mb-6">Your Cart</h2>
      <div className="grid grid-cols-[1fr_320px] gap-6">
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {cart.map(i => (
            <div key={i.id} className="flex gap-4 p-4 items-center">
              <div className="w-20 h-20 bg-blue-50 rounded-lg flex items-center justify-center text-3xl shrink-0">{i.emoji}</div>
              <div className="flex-1">
                <div className="text-xs text-gray-400">{i.brand}</div>
                <div className="font-bold text-sm">{i.name}</div>
                <div className="text-[#1B5E8F] font-extrabold mt-1">{fmt(i.price)}</div>
                <div className="flex items-center gap-3 mt-2">
                  <button onClick={() => updateQty(i.id, i.qty - 1)} className="w-7 h-7 border rounded flex items-center justify-center text-lg hover:bg-gray-50">−</button>
                  <span className="font-bold">{i.qty}</span>
                  <button onClick={() => updateQty(i.id, i.qty + 1)} className="w-7 h-7 border rounded flex items-center justify-center text-lg hover:bg-gray-50">+</button>
                  <button onClick={() => removeFromCart(i.id)} className="text-red-400 text-xs ml-2 hover:text-red-600">Remove</button>
                </div>
              </div>
              <div className="font-extrabold text-[#1B5E8F]">{fmt(i.price * i.qty)}</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 h-fit sticky top-20">
          <h3 className="font-bold text-base mb-4">Order Summary</h3>
          {cart.map(i => (
            <div key={i.id} className="flex justify-between text-sm py-1.5 border-b border-gray-100">
              <span className="text-gray-500">{i.emoji} {i.name.substring(0, 22)}… ×{i.qty}</span>
              <span className="font-semibold">{fmt(i.price * i.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between font-extrabold text-lg text-[#1B5E8F] mt-4">
            <span>Total</span><span>{fmt(cartTotal)}</span>
          </div>
          <button onClick={() => setPage('checkout')} className="btn-copper w-full text-center mt-4 block py-3">Proceed to Checkout →</button>
          <button onClick={() => setPage('home')} className="btn-outline w-full text-center mt-2 block py-2 text-sm">Continue Shopping</button>
        </div>
      </div>
    </div>
  );
}

function CheckoutPage({ cart, cartTotal, clearCart, setPage }) {
  const [form, setForm] = useState({ name:'', email:'', phone:'', org:'', address:'', city:'Nairobi', country:'Kenya' });
  const [payMethod, setPayMethod] = useState('mpesa');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const placeOrder = async () => {
    if (!form.name || !form.email || !form.phone) { setStatus('⚠️ Please fill in all required fields'); return; }
    setLoading(true); setStatus('');
    if (payMethod === 'mpesa') {
      try {
        const res = await fetch('/api/mpesa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone: form.phone, amount: cartTotal, name: form.name })
        });
        const data = await res.json();
        if (data.success) {
          setStatus('✅ M-Pesa prompt sent! Enter your PIN on your phone.');
          clearCart();
          setTimeout(() => setPage('home'), 4000);
        } else {
          setStatus('❌ M-Pesa error: ' + (data.message || 'Please try again'));
        }
      } catch {
        setStatus('❌ Network error. Please try again.');
      }
    } else {
      setTimeout(() => {
        setStatus('✅ Order placed! Our team will contact you shortly.');
        clearCart();
        setTimeout(() => setPage('home'), 3000);
      }, 1200);
    }
    setLoading(false);
  };

  const payMethods = [
    { id: 'mpesa',   icon: '📱', label: 'M-Pesa',       sub: 'STK Push' },
    { id: 'card',    icon: '💳', label: 'Card',          sub: 'Visa/Mastercard' },
    { id: 'invoice', icon: '🏦', label: 'Invoice/LPO',   sub: 'Institutional' },
    { id: 'bank',    icon: '🏧', label: 'Bank Transfer', sub: 'EFT/RTGS' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <h2 className="text-2xl font-bold text-[#1B5E8F] mb-6">Checkout</h2>
      <div className="grid grid-cols-[1fr_340px] gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-8">

          {/* Contact */}
          <section>
            <h3 className="font-bold text-[#1B5E8F] border-b pb-2 mb-4">Contact Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Full Name *</label><input className="form-input" value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Dr. Jane Wanjiru"/></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Email *</label><input className="form-input" type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="jane@hospital.co.ke"/></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Phone (M-Pesa) *</label><input className="form-input" value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="0712345678"/></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Organisation</label><input className="form-input" value={form.org} onChange={e=>update('org',e.target.value)} placeholder="Kenyatta National Hospital"/></div>
            </div>
          </section>

          {/* Address */}
          <section>
            <h3 className="font-bold text-[#1B5E8F] border-b pb-2 mb-4">Delivery Address</h3>
            <div className="mb-3"><label className="text-xs font-semibold text-gray-500 block mb-1">Street / Building</label><input className="form-input" value={form.address} onChange={e=>update('address',e.target.value)} placeholder="Upper Hill Medical Centre"/></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">City</label><input className="form-input" value={form.city} onChange={e=>update('city',e.target.value)}/></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Country</label>
                <select className="form-input" value={form.country} onChange={e=>update('country',e.target.value)}>
                  {['Kenya','Uganda','Tanzania','Rwanda','Ethiopia'].map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h3 className="font-bold text-[#1B5E8F] border-b pb-2 mb-4">Payment Method</h3>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {payMethods.map(m => (
                <div key={m.id} onClick={() => setPayMethod(m.id)}
                  className={`border-2 rounded-xl p-3 text-center cursor-pointer transition-all ${payMethod === m.id ? 'border-[#1B5E8F] bg-blue-50' : 'border-gray-200 hover:border-blue-200'}`}>
                  <div className="text-2xl mb-1">{m.icon}</div>
                  <div className="text-xs font-bold">{m.label}</div>
                  <div className="text-xs text-gray-400">{m.sub}</div>
                </div>
              ))}
            </div>
            {payMethod === 'mpesa' && (
              <div className="bg-blue-50 rounded-lg p-3 text-sm text-gray-600">
                📱 An M-Pesa STK push will be sent to your phone. Enter your PIN to complete payment.
              </div>
            )}
            {payMethod === 'card' && (
              <div className="space-y-3">
                <div><label className="text-xs font-semibold text-gray-500 block mb-1">Card Number</label><input className="form-input" placeholder="4111 1111 1111 1111"/></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="text-xs font-semibold text-gray-500 block mb-1">Expiry</label><input className="form-input" placeholder="MM/YY"/></div>
                  <div><label className="text-xs font-semibold text-gray-500 block mb-1">CVV</label><input className="form-input" placeholder="123"/></div>
                </div>
              </div>
            )}
            {payMethod === 'invoice' && (
              <div className="bg-yellow-50 rounded-lg p-3 text-sm text-gray-600">
                🏦 Our team will send a proforma invoice to your email within 1 business day.
              </div>
            )}
            {payMethod === 'bank' && (
              <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 space-y-1">
                <p className="font-bold">Bank Transfer Details:</p>
                <p>Bank: Equity Bank Kenya</p>
                <p>Account Name: The East Africa Medical Company Ltd</p>
                <p>Account No: 0123456789012</p>
                <p>Branch: Upper Hill</p>
              </div>
            )}
          </section>

          {status && <div className={`p-3 rounded-lg text-sm font-semibold ${status.startsWith('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>{status}</div>}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 h-fit sticky top-20">
          <h3 className="font-bold mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            {cart.map(i => (
              <div key={i.id} className="flex justify-between text-sm border-b pb-2">
                <span className="text-gray-500">{i.emoji} {i.name.substring(0,20)}… ×{i.qty}</span>
                <span className="font-semibold">{fmt(i.price * i.qty)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-extrabold text-lg text-[#1B5E8F] mb-1">
            <span>Total</span><span>{fmt(cartTotal)}</span>
          </div>
          <p className="text-xs text-gray-400 mb-4">+ delivery (quoted separately)</p>
          <button onClick={placeOrder} disabled={loading}
            className="btn-copper w-full text-center block py-3 text-base disabled:opacity-60">
            {loading ? 'Processing…' : 'Place Order 🔒'}
          </button>
          <p className="text-xs text-gray-400 text-center mt-2">Secured by Safaricom Daraja API</p>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-[#1B5E8F] mb-4">About TEAMCO</h1>
        <p className="text-gray-500 text-lg">The East Africa Medical Company Limited</p>
      </div>
      <div className="grid grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="text-xl font-bold text-[#1B5E8F] mb-3">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">To make quality medical equipment accessible and affordable to healthcare facilities across East Africa. We source, refurbish, and supply WHO-compliant medical equipment that meets international standards at 40–70% below new prices.</p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#1B5E8F] mb-3">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">Founded in 2010, TEAMCO began with a simple idea: that every hospital in East Africa deserves access to reliable diagnostic equipment. Today we serve over 340 healthcare facilities across Kenya, Uganda, Tanzania, Rwanda and Ethiopia.</p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-12">
        {[['1,200+','Equipment items'],['340+','Facilities served'],['5','Countries'],['12+ yrs','Experience']].map(([n,l]) => (
          <div key={l} className="bg-blue-50 rounded-xl p-5 text-center border border-blue-100">
            <div className="text-3xl font-extrabold text-[#1B5E8F]">{n}</div>
            <div className="text-sm text-gray-500 mt-1">{l}</div>
          </div>
        ))}
      </div>
      <div className="bg-[#1B5E8F] rounded-2xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-3">Why Choose TEAMCO?</h2>
        <div className="grid grid-cols-3 gap-6 mt-6 text-sm">
          {[['🔬','WHO Certified','All equipment refurbished to WHO standards'],['🛡️','12-Month Warranty','Every unit backed by a full warranty'],['🚚','Fast Delivery','3–5 days to Nairobi, 7–14 days upcountry'],['💰','Best Prices','40–70% below new equipment prices'],['🔧','After-Sales Service','On-site maintenance and spare parts'],['📋','Institutional Billing','LPO, invoicing and payment plans available']].map(([ic,t,d])=>(
            <div key={t} className="bg-white/10 rounded-xl p-4">
              <div className="text-3xl mb-2">{ic}</div>
              <div className="font-bold">{t}</div>
              <div className="text-white/70 text-xs mt-1">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const update = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = () => { if(form.name && form.email && form.message) setSent(true); };

  return (
    <main className="max-w-5xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-extrabold text-[#1B5E8F] mb-2">Contact Us</h1>
      <p className="text-gray-500 mb-10">Get in touch for quotes, service requests or general enquiries.</p>
      <div className="grid grid-cols-[1fr_340px] gap-8">
        {sent ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-12 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Message Sent!</h3>
            <p className="text-green-600">Our team will respond within 1 business day.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Name *</label><input className="form-input" value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Your full name"/></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Email *</label><input className="form-input" type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="you@hospital.co.ke"/></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Phone</label><input className="form-input" value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="0712345678"/></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Subject</label>
                <select className="form-input" value={form.subject} onChange={e=>update('subject',e.target.value)}>
                  <option value="">Select…</option>
                  <option>Request a Quote</option><option>Equipment Enquiry</option><option>Service / Repair</option><option>Spare Parts</option><option>General Enquiry</option>
                </select>
              </div>
            </div>
            <div><label className="text-xs font-semibold text-gray-500 block mb-1">Message *</label><textarea className="form-input min-h-[120px] resize-none" value={form.message} onChange={e=>update('message',e.target.value)} placeholder="Describe your equipment needs…"/></div>
            <button onClick={submit} className="btn-copper w-full py-3 text-base">Send Message</button>
          </div>
        )}
        <div className="space-y-4">
          {[['📍','Address','Upper Hill Medical Centre\nNairobi, Kenya'],['📞','Phone','+254 700 000 000\n+254 720 000 000'],['✉️','Email','info@teamco.co.ke\nsales@teamco.co.ke'],['🕐','Working Hours','Mon–Fri: 8AM–6PM\nSat: 9AM–2PM']].map(([ic,t,d])=>(
            <div key={t} className="bg-white rounded-xl border border-gray-200 p-4 flex gap-3">
              <span className="text-2xl">{ic}</span>
              <div><div className="font-bold text-sm text-[#1B5E8F]">{t}</div><div className="text-sm text-gray-500 whitespace-pre-line">{d}</div></div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── Root App with simple client-side routing ──────────────
export default function App() {
  const [page, setPage] = useState('home');
  const cartHook = useCart();

  const pages = {
    home:     <HomePage addToCart={cartHook.addToCart} />,
    cart:     <CartPage {...cartHook} setPage={setPage} />,
    checkout: <CheckoutPage {...cartHook} setPage={setPage} />,
    about:    <AboutPage />,
    contact:  <ContactPage />,
  };

  return (
    <CartContext.Provider value={cartHook}>
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cartHook.cartCount} setPage={setPage} currentPage={page} />
        <div className="flex-1">
          {pages[page] || pages.home}
        </div>
        <Footer setPage={setPage} />
      </div>
    </CartContext.Provider>
  );
}