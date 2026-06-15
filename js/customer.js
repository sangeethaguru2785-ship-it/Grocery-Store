const customerOrders = [
  { id: '#ORD-001', items: ['Fresh Organic Apples', 'Whole Milk', 'Sourdough Bread'], total: 12.47, date: '2026-06-10', status: 'Delivered', img: 'images/apples.jpg' },
  { id: '#ORD-004', items: ['Chicken Breast', 'Spinach Bundle', 'Carrots'], total: 14.27, date: '2026-06-07', status: 'Delivered', img: 'images/chicken.jpg' },
  { id: '#ORD-006', items: ['Salmon', 'Green Tea', 'Bananas'], total: 19.47, date: '2026-06-05', status: 'Processing', img: 'images/salmon.jpg' },
  { id: '#ORD-009', items: ['Eggs', 'Orange Juice', 'Muffins'], total: 14.97, date: '2026-06-03', status: 'Pending', img: 'images/eggs.jpg' },
  { id: '#ORD-010', items: ['Organic Apples', 'Carrots', 'Milk'], total: 11.97, date: '2026-05-28', status: 'Delivered', img: 'images/apples.jpg' },
  { id: '#ORD-011', items: ['Chicken Breast', 'Bread', 'Green Tea'], total: 16.47, date: '2026-05-20', status: 'Delivered', img: 'images/chicken.jpg' },
  { id: '#ORD-012', items: ['Spinach', 'Bananas', 'Orange Juice'], total: 9.27, date: '2026-05-15', status: 'Cancelled', img: 'images/spinach.jpg' },
  { id: '#ORD-013', items: ['Salmon', 'Muffins'], total: 18.98, date: '2026-05-10', status: 'Delivered', img: 'images/salmon.jpg' },
];

function switchTab(tab, el) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  if (el) el.classList.add('active');

  const titles = {
    overview: ['My Dashboard', 'Welcome back, Sarah! Here\'s your order summary.'],
    orders: ['My Orders', 'Track and view all your orders.'],
    wishlist: ['My Wishlist', 'Items you\'ve saved for later.'],
    profile: ['My Profile', 'Manage your personal information.'],
    addresses: ['My Addresses', 'Manage your delivery addresses.'],
  };
  document.getElementById('pageTitle').textContent = titles[tab][0];
  document.getElementById('pageSubtitle').textContent = titles[tab][1];

  if (tab === 'orders') renderCustomerOrders();
  if (tab === 'overview') renderCustomerRecentOrders();

  if (window.innerWidth <= 768) toggleSidebar();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function confirmLogout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'index.html';
  }
}

function renderCustomerRecentOrders() {
  const container = document.getElementById('customerRecentOrders');
  container.innerHTML = customerOrders.slice(0, 3).map(o => `
    <div class="order-card">
      <div class="order-top">
        <span class="order-id">${o.id} · ${o.items.slice(0, 2).join(', ')}${o.items.length > 2 ? ' +' + (o.items.length - 2) + ' more' : ''}</span>
        <span class="order-date">${o.date}</span>
      </div>
      <div class="order-items">
        ${o.items.slice(0, 4).map(item => `<img src="${o.img}" alt="${item}">`).join('')}
      </div>
      <div class="order-bottom">
        <span class="order-total">$${o.total.toFixed(2)}</span>
        <span class="status ${o.status.toLowerCase()}">${o.status}</span>
      </div>
    </div>
  `).join('');
}

function renderCustomerOrders() {
  const container = document.getElementById('customerAllOrders');
  if (!container) return;
  container.innerHTML = customerOrders.map(o => `
    <div class="order-card">
      <div class="order-top">
        <div>
          <span class="order-id">${o.id}</span>
          <span style="color:var(--text-light);font-size:13px;margin-left:12px;">${o.items.length} items</span>
        </div>
        <span class="order-date">${o.date}</span>
      </div>
      <div class="order-items">
        ${o.items.slice(0, 5).map(item => `<img src="${o.img}" alt="${item}">`).join('')}
        ${o.items.length > 5 ? `<div style="width:44px;height:44px;border-radius:8px;border:2px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--text-light);background:var(--bg);">+${o.items.length - 5}</div>` : ''}
      </div>
      <div class="order-bottom">
        <div>
          <span class="order-total">$${o.total.toFixed(2)}</span>
          <span style="margin-left:16px;">Items: ${o.items.join(', ')}</span>
        </div>
        <span class="status ${o.status.toLowerCase()}">${o.status}</span>
      </div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderCustomerRecentOrders();
  const user = getSession();
  if (user) {
    document.querySelector('.topbar-left p').textContent = `Welcome back, ${user.name.split(' ')[0]}! Here's your order summary.`;
    const profileImg = document.querySelector('.profile-card img');
    if (profileImg) {
      profileImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2e7d32&color=fff&size=100`;
    }
    const profileName = document.querySelector('.profile-card h2');
    if (profileName) profileName.textContent = user.name;
    const profileEmail = document.querySelector('.profile-card p');
    if (profileEmail) profileEmail.textContent = user.email;
    const emailFields = document.querySelectorAll('.info-field input[type="email"]');
    emailFields.forEach(el => el.value = user.email);
    const nameParts = user.name.split(' ');
    const firstNameFields = document.querySelectorAll('.info-field input[value="Sarah"]');
    firstNameFields.forEach(el => el.value = nameParts[0] || '');
    const lastNameFields = document.querySelectorAll('.info-field input[value="Johnson"]');
    lastNameFields.forEach(el => el.value = nameParts.slice(1).join(' ') || '');
  }
});
