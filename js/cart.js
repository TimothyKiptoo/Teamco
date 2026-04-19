// Cart state stored in localStorage
function getCart() {
  return JSON.parse(localStorage.getItem('teamco_cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('teamco_cart', JSON.stringify(cart));
  updateCartCount();
}
function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    const p = PRODUCTS.find(p => p.id === productId);
    if (p) cart.push({ id: p.id, name: p.name, price: p.price, emoji: p.emoji, brand: p.brand, qty });
  }
  saveCart(cart);
  showToast('Added to cart ✓');
}
function removeFromCart(productId) {
  saveCart(getCart().filter(i => i.id !== productId));
}
function updateQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) { item.qty = Math.max(1, qty); saveCart(cart); }
}
function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}
function updateCartCount() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCartCount();
}
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}
document.addEventListener('DOMContentLoaded', updateCartCount);