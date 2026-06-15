const products = [
  { id: 1, name: 'Fresh Organic Apples', category: 'Fruits', price: 4.99, oldPrice: 6.99, desc: 'Crisp and juicy organic apples picked fresh from the orchard. Rich in fiber and vitamins.', img: 'images/apples.jpg', badge: 'Organic' },
  { id: 2, name: 'Ripe Bananas Bunch', category: 'Fruits', price: 2.49, oldPrice: null, desc: 'Naturally ripened bananas, perfect for smoothies or a healthy snack.', img: 'images/bananas.jpg', badge: null },
  { id: 3, name: 'Fresh Spinach Bundle', category: 'Vegetables', price: 3.29, oldPrice: 4.29, desc: 'Locally sourced organic spinach leaves, packed with iron and essential nutrients.', img: 'images/spinach.jpg', badge: 'Sale' },
  { id: 4, name: 'Organic Carrots 1kg', category: 'Vegetables', price: 2.99, oldPrice: null, desc: 'Sweet and crunchy organic carrots. Great for salads, soups, or snacking.', img: 'images/carrots.jpg', badge: null },
  { id: 5, name: 'Fresh Whole Milk 1L', category: 'Dairy', price: 3.99, oldPrice: 4.99, desc: 'Farm-fresh whole milk from grass-fed cows. Creamy and delicious.', img: 'images/milk.jpg', badge: '-20%' },
  { id: 6, name: 'Free Range Eggs (12pk)', category: 'Dairy', price: 5.49, oldPrice: null, desc: 'Free-range brown eggs from happy hens. High in protein and omega-3.', img: 'images/eggs.jpg', badge: null },
  { id: 7, name: 'Sourdough Bread Loaf', category: 'Bakery', price: 4.49, oldPrice: 5.99, desc: 'Artisan sourdough bread baked fresh daily. Crusty outside, soft inside.', img: 'images/bread.jpg', badge: 'Fresh' },
  { id: 8, name: 'Blueberry Muffins (4pk)', category: 'Bakery', price: 5.99, oldPrice: null, desc: 'Fluffy blueberry muffins made with real butter and fresh blueberries.', img: 'images/muffins.jpg', badge: null },
  { id: 9, name: 'Chicken Breast 500g', category: 'Meat', price: 7.99, oldPrice: 9.99, desc: 'Boneless skinless chicken breast. Lean, protein-rich, and hormone-free.', img: 'images/chicken.jpg', badge: '-20%' },
  { id: 10, name: 'Fresh Atlantic Salmon', category: 'Meat', price: 12.99, oldPrice: null, desc: 'Premium Atlantic salmon fillet. Rich in omega-3 fatty acids.', img: 'images/salmon.jpg', badge: 'Premium' },
  { id: 11, name: 'Orange Juice 1L', category: 'Beverages', price: 3.49, oldPrice: 4.49, desc: 'Freshly squeezed orange juice with no added sugar. Vitamin C packed.', img: 'images/ojuice.jpg', badge: null },
  { id: 12, name: 'Green Tea 20 Bags', category: 'Beverages', price: 3.99, oldPrice: null, desc: 'Premium Japanese green tea. Rich in antioxidants and naturally refreshing.', img: 'images/greentea.jpg', badge: 'Eco' },
];

let cart = [];
let currentProduct = null;
let modalQty = 1;

function renderProducts(filteredProducts) {
  const grid = document.getElementById('productGrid');
  const items = filteredProducts || products;

  grid.innerHTML = items.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-bottom">
          <div class="product-price">
            <span class="current-price">$${p.price.toFixed(2)}</span>
            ${p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );
  renderProducts(filtered);
}

function filterByCategory(category) {
  document.getElementById('searchInput').value = '';
  const filtered = products.filter(p => p.category === category);
  renderProducts(filtered);
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  modalQty = 1;
  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalImg').alt = p.name;
  document.getElementById('modalCategory').textContent = p.category;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').textContent = `$${p.price.toFixed(2)}`;
  document.getElementById('modalOldPrice').textContent = p.oldPrice ? `$${p.oldPrice.toFixed(2)}` : '';
  document.getElementById('modalQty').textContent = '1';
  document.getElementById('modalOverlay').classList.add('active');
  document.getElementById('productModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow = '';
}

function changeQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById('modalQty').textContent = modalQty;
}

function addFromModal() {
  if (!currentProduct) return;
  for (let i = 0; i < modalQty; i++) {
    addToCart(currentProduct.id);
  }
  closeModal();
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const p = products.find(x => x.id === id);
    if (p) cart.push({ ...p, qty: 1 });
  }
  updateCartUI();
  showAddedFeedback();
}

function showAddedFeedback() {
  const btn = document.querySelector('.cart-icon');
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => btn.style.transform = '', 200);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    updateCartUI();
  }
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;

  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>$${item.price.toFixed(2)}</p>
        <div class="cart-item-qty">
          <button onclick="changeCartQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('active');
  document.getElementById('cartSidebar').classList.toggle('active');
  document.body.style.overflow = document.body.style.overflow === 'hidden' ? '' : 'hidden';
}

function toggleMenu() {
  document.getElementById('mainNav').classList.toggle('active');
}

function toggleUserMenu() {
  document.getElementById('userMenu').classList.toggle('active');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.user-dropdown')) {
    const menu = document.getElementById('userMenu');
    if (menu) menu.classList.remove('active');
  }
});

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  alert(`Order placed successfully!\nTotal: $${total.toFixed(2)}\nThank you for shopping with Stackly!`);
  cart = [];
  updateCartUI();
  toggleCart();
}

function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('newsletterEmail');
  const msg = document.getElementById('newsletterMsg');
  const email = input.value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!re.test(email)) {
    msg.innerHTML = '<i class="fas fa-exclamation-circle" style="color:#e53935;margin-right:6px;"></i>Please enter a valid email address.';
    msg.style.color = '#e53935';
    input.style.borderColor = '#e53935';
    return;
  }

  msg.innerHTML = '<i class="fas fa-check-circle" style="color:#2e7d32;margin-right:6px;"></i>Subscribed successfully! Welcome to Stackly.';
  msg.style.color = '#2e7d32';
  input.style.borderColor = '#2e7d32';
  input.value = '';
  setTimeout(() => {
    msg.innerHTML = '';
    input.style.borderColor = '';
  }, 4000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  if (typeof updateHeaderForAuth === 'function') updateHeaderForAuth();
  initScrollAnimations();
});

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        const anim = entry.target.dataset.anim || 'fade-in-up';
        entry.target.style.animation = `${anim} ${entry.target.dataset.duration || '0.6s'} ease ${entry.target.dataset.delay || '0s'} forwards`;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.scroll-animate').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}
