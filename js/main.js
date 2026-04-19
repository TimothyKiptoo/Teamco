document.addEventListener('DOMContentLoaded', () => {
  // Render featured products on homepage
  const grid = document.getElementById('featured-grid');
  if (grid) renderProducts(PRODUCTS.slice(0, 4), grid);

  // Search
  const searchBtn = document.getElementById('search-btn');
  const searchInput = document.getElementById('search-input');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const q = searchInput.value.trim();
      if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
    });
  }

  // Category pills
  document.querySelectorAll('.pill[data-cat]').forEach(p => {
    p.addEventListener('click', () => {
      window.location.href = `shop.html?cat=${p.dataset.cat}`;
    });
  });
});

function renderProducts(products, container) {
  container.innerHTML = products.map(p => `
    <div class="prod-card">
      <div class="prod-img">
        ${p.emoji}
        <div class="prod-badges">
          ${p.new ? '<span class="badge badge-blue">New In</span>' : ''}
        </div>
        <div class="prod-grade">
          <span class="badge ${p.grade === 'A' ? 'badge-green' : 'badge-red'}">Grade ${p.grade}</span>
        </div>
      </div>
      <div class="prod-info">
        <div class="prod-brand">${p.brand}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-model">${p.model}</div>
        <div>
          <span class="prod-price">${formatKES(p.price)}</span>
          <span class="prod-old">${formatKES(p.oldPrice)}</span>
        </div>
        <div class="prod-actions">
          ${p.inStock
            ? `<button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>`
            : `<button class="btn btn-outline" disabled>Out of Stock</button>`}
          <a href="product.html?id=${p.id}" class="btn btn-outline">Details</a>
        </div>
      </div>
    </div>
  `).join('');
}