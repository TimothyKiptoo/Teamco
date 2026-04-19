document.addEventListener('DOMContentLoaded', () => {
  renderOrderSummary();

  // Payment method toggle
  document.querySelectorAll('.pay-method').forEach(m => {
    m.addEventListener('click', () => {
      document.querySelectorAll('.pay-method').forEach(x => x.classList.remove('active'));
      m.classList.add('active');
      const method = m.dataset.method;
      document.getElementById('mpesa-fields').style.display = method === 'mpesa' ? 'block' : 'none';
      document.getElementById('card-fields').style.display = method === 'card' ? 'block' : 'none';
    });
  });

  // Submit order
  document.getElementById('place-order-btn').addEventListener('click', placeOrder);
});

function renderOrderSummary() {
  const cart = getCart();
  const el = document.getElementById('order-items');
  if (!el) return;
  el.innerHTML = cart.map(i => `
    <div class="summary-row">
      <span>${i.emoji} ${i.name} ×${i.qty}</span>
      <span>${formatKES(i.price * i.qty)}</span>
    </div>
  `).join('');
  document.getElementById('order-subtotal').textContent = formatKES(getCartTotal());
  document.getElementById('order-total').textContent = formatKES(getCartTotal());
}

async function placeOrder() {
  const btn = document.getElementById('place-order-btn');
  const method = document.querySelector('.pay-method.active')?.dataset.method;
  if (!method) { showToast('Please select a payment method'); return; }

  const name = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  if (!name || !email || !phone) { showToast('Please fill in all required fields'); return; }

  btn.textContent = 'Processing...';
  btn.disabled = true;

  if (method === 'mpesa') {
    try {
      const res = await fetch('/api/mpesa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, amount: getCartTotal(), name })
      });
      const data = await res.json();
      if (data.success) {
        showToast('M-Pesa prompt sent to your phone! ✓');
        localStorage.removeItem('teamco_cart');
        setTimeout(() => window.location.href = 'index.html', 3000);
      } else {
        showToast('M-Pesa error: ' + (data.message || 'Try again'));
        btn.textContent = 'Place Order'; btn.disabled = false;
      }
    } catch (e) {
      showToast('Network error. Please try again.');
      btn.textContent = 'Place Order'; btn.disabled = false;
    }
  } else {
    // Card payment placeholder (integrate Stripe or Flutterwave here)
    showToast('Redirecting to card payment...');
    setTimeout(() => {
      showToast('Order placed! ✓');
      localStorage.removeItem('teamco_cart');
      setTimeout(() => window.location.href = 'index.html', 2000);
    }, 1500);
  }
}