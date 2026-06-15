const adminProducts = [
  { id: 1, name: 'Fresh Organic Apples', category: 'Fruits', price: 4.99, oldPrice: 6.99, desc: 'Crisp and juicy organic apples.', img: 'images/apples.jpg', badge: 'Organic' },
  { id: 2, name: 'Ripe Bananas Bunch', category: 'Fruits', price: 2.49, oldPrice: null, desc: 'Naturally ripened bananas.', img: 'images/bananas.jpg', badge: null },
  { id: 3, name: 'Fresh Spinach Bundle', category: 'Vegetables', price: 3.29, oldPrice: 4.29, desc: 'Organic spinach leaves.', img: 'images/spinach.jpg', badge: 'Sale' },
  { id: 4, name: 'Organic Carrots 1kg', category: 'Vegetables', price: 2.99, oldPrice: null, desc: 'Sweet organic carrots.', img: 'images/carrots.jpg', badge: null },
  { id: 5, name: 'Fresh Whole Milk 1L', category: 'Dairy', price: 3.99, oldPrice: 4.99, desc: 'Farm-fresh whole milk.', img: 'images/milk.jpg', badge: '-20%' },
  { id: 6, name: 'Free Range Eggs (12pk)', category: 'Dairy', price: 5.49, oldPrice: null, desc: 'Free-range brown eggs.', img: 'images/eggs.jpg', badge: null },
  { id: 7, name: 'Sourdough Bread Loaf', category: 'Bakery', price: 4.49, oldPrice: 5.99, desc: 'Artisan sourdough bread.', img: 'images/bread.jpg', badge: 'Fresh' },
  { id: 8, name: 'Blueberry Muffins (4pk)', category: 'Bakery', price: 5.99, oldPrice: null, desc: 'Fluffy blueberry muffins.', img: 'images/muffins.jpg', badge: null },
  { id: 9, name: 'Chicken Breast 500g', category: 'Meat', price: 7.99, oldPrice: 9.99, desc: 'Boneless chicken breast.', img: 'images/chicken.jpg', badge: '-20%' },
  { id: 10, name: 'Fresh Atlantic Salmon', category: 'Meat', price: 12.99, oldPrice: null, desc: 'Premium salmon fillet.', img: 'images/salmon.jpg', badge: 'Premium' },
  { id: 11, name: 'Orange Juice 1L', category: 'Beverages', price: 3.49, oldPrice: 4.49, desc: 'Freshly squeezed OJ.', img: 'images/ojuice.jpg', badge: null },
  { id: 12, name: 'Green Tea 20 Bags', category: 'Beverages', price: 3.99, oldPrice: null, desc: 'Premium green tea.', img: 'images/greentea.jpg', badge: 'Eco' },
];

const adminOrders = [
  { id: '#ORD-001', customer: 'Sarah Johnson', items: ['Fresh Organic Apples', 'Whole Milk'], total: 12.47, date: '2026-06-10', status: 'Delivered' },
  { id: '#ORD-002', customer: 'Mike Chen', items: ['Chicken Breast', 'Spinach Bundle'], total: 11.28, date: '2026-06-10', status: 'Processing' },
  { id: '#ORD-003', customer: 'Emily Davis', items: ['Sourdough Bread', 'Eggs'], total: 9.98, date: '2026-06-09', status: 'Pending' },
  { id: '#ORD-004', customer: 'James Wilson', items: ['Salmon', 'Green Tea'], total: 16.98, date: '2026-06-09', status: 'Delivered' },
  { id: '#ORD-005', customer: 'Lisa Brown', items: ['Bananas', 'Orange Juice'], total: 5.98, date: '2026-06-08', status: 'Cancelled' },
  { id: '#ORD-006', customer: 'Sarah Johnson', items: ['Carrots', 'Milk', 'Bread'], total: 11.47, date: '2026-06-07', status: 'Delivered' },
  { id: '#ORD-007', customer: 'Mike Chen', items: ['Apples', 'Muffins'], total: 10.98, date: '2026-06-06', status: 'Delivered' },
  { id: '#ORD-008', customer: 'Emily Davis', items: ['Green Tea', 'Bananas'], total: 6.48, date: '2026-06-05', status: 'Processing' },
];

let nextProductId = 13;

function switchTab(tab, el) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  if (el) el.classList.add('active');

  const titles = {
    overview: ['Dashboard', 'Welcome back, Admin! Here\'s what\'s happening today.'],
    products: ['Products', 'Manage your product catalog.'],
    orders: ['Orders', 'View and manage customer orders.'],
    customers: ['Customers', 'Manage registered customers.'],
    categories: ['Categories', 'Organize products by categories.'],
    reports: ['Reports', 'Sales and revenue analytics.'],
  };
  document.getElementById('pageTitle').textContent = titles[tab][0];
  document.getElementById('pageSubtitle').textContent = titles[tab][1];

  if (tab === 'products') renderAdminProducts();
  if (tab === 'orders') renderAllOrders();
  if (tab === 'overview') renderRecentOrders();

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

function renderRecentOrders() {
  const tbody = document.getElementById('ordersTableBody');
  tbody.innerHTML = adminOrders.slice(0, 4).map(o => `
    <tr>
      <td data-label="Order ID"><strong>${o.id}</strong></td>
      <td data-label="Customer">${o.customer}</td>
      <td data-label="Product">${o.items.join(', ')}</td>
      <td data-label="Date">${o.date}</td>
      <td data-label="Total"><strong>$${o.total.toFixed(2)}</strong></td>
      <td data-label="Status"><span class="status ${o.status.toLowerCase()}">${o.status}</span></td>
      <td data-label="Action"><button class="action-btn">View</button></td>
    </tr>
  `).join('');
}

function renderAllOrders() {
  const tbody = document.getElementById('allOrdersBody');
  tbody.innerHTML = adminOrders.map(o => `
    <tr>
      <td data-label="Order ID"><strong>${o.id}</strong></td>
      <td data-label="Customer">${o.customer}</td>
      <td data-label="Items">${o.items.join(', ')}</td>
      <td data-label="Date">${o.date}</td>
      <td data-label="Total"><strong>$${o.total.toFixed(2)}</strong></td>
      <td data-label="Status"><span class="status ${o.status.toLowerCase()}">${o.status}</span></td>
      <td data-label="Action">
        <button class="action-btn">View</button>
        <button class="action-btn ${o.status === 'Pending' ? '' : 'danger'}" onclick="updateOrderStatus('${o.id}')">
          ${o.status === 'Pending' ? 'Approve' : o.status === 'Processing' ? 'Ship' : 'Cancel'}
        </button>
      </td>
    </tr>
  `).join('');
}

function updateOrderStatus(id) {
  const order = adminOrders.find(o => o.id === id);
  if (!order) return;
  if (order.status === 'Pending') order.status = 'Processing';
  else if (order.status === 'Processing') order.status = 'Delivered';
  else order.status = 'Cancelled';
  renderAllOrders();
}

function renderAdminProducts() {
  const grid = document.getElementById('adminProductGrid');
  grid.innerHTML = adminProducts.map(p => `
    <div class="admin-product-card">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="card-info">
        <h4>${p.name}</h4>
        <span class="category-tag">${p.category}</span>
        <div class="price">$${p.price.toFixed(2)} ${p.oldPrice ? `<span style="font-size:13px;color:var(--text-light);text-decoration:line-through;font-weight:400;">$${p.oldPrice.toFixed(2)}</span>` : ''}</div>
      </div>
      <div class="card-actions">
        <button class="action-btn" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i> Edit</button>
        <button class="action-btn danger" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>
  `).join('');
}

function openProductModal(data) {
  const modal = document.getElementById('productModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (data) {
    document.getElementById('productModalTitle').textContent = 'Edit Product';
    document.getElementById('editProductId').value = data.id;
    document.getElementById('prodName').value = data.name;
    document.getElementById('prodCategory').value = data.category;
    document.getElementById('prodPrice').value = data.price;
    document.getElementById('prodOldPrice').value = data.oldPrice || '';
    document.getElementById('prodDesc').value = data.desc;
    document.getElementById('prodImage').value = data.img;
    document.getElementById('prodBadge').value = data.badge || '';
  } else {
    document.getElementById('productModalTitle').textContent = 'Add Product';
    document.getElementById('editProductId').value = '';
    document.getElementById('prodName').value = '';
    document.getElementById('prodCategory').value = '';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodOldPrice').value = '';
    document.getElementById('prodDesc').value = '';
    document.getElementById('prodImage').value = '';
    document.getElementById('prodBadge').value = '';
  }
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow = '';
}

function saveProduct(e) {
  e.preventDefault();
  const editId = document.getElementById('editProductId').value;
  const data = {
    name: document.getElementById('prodName').value,
    category: document.getElementById('prodCategory').value,
    price: parseFloat(document.getElementById('prodPrice').value),
    oldPrice: document.getElementById('prodOldPrice').value ? parseFloat(document.getElementById('prodOldPrice').value) : null,
    desc: document.getElementById('prodDesc').value,
    img: document.getElementById('prodImage').value,
    badge: document.getElementById('prodBadge').value || null,
  };

  if (editId) {
    const idx = adminProducts.findIndex(p => p.id === parseInt(editId));
    if (idx !== -1) {
      adminProducts[idx] = { ...adminProducts[idx], ...data };
    }
  } else {
    data.id = nextProductId++;
    adminProducts.push(data);
  }

  closeProductModal();
  renderAdminProducts();
}

function editProduct(id) {
  const p = adminProducts.find(x => x.id === id);
  if (p) openProductModal(p);
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  const idx = adminProducts.findIndex(p => p.id === id);
  if (idx !== -1) {
    adminProducts.splice(idx, 1);
    renderAdminProducts();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderRecentOrders();
});
