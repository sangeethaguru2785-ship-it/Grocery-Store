const usersKey = 'Stackly_users';
const sessionKey = 'Stackly_session';

const defaultUsers = [
  { id: 1, name: 'Admin', email: 'admin@Stackly.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'Sarah Johnson', email: 'customer@Stackly.com', password: 'customer123', role: 'customer' },
];

function getUsers() {
  const stored = localStorage.getItem(usersKey);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(usersKey, JSON.stringify(defaultUsers));
  return [...defaultUsers];
}

function saveUsers(users) {
  localStorage.setItem(usersKey, JSON.stringify(users));
}

function getSession() {
  const s = localStorage.getItem(sessionKey);
  return s ? JSON.parse(s) : null;
}

function setSession(user) {
  localStorage.setItem(sessionKey, JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  }));
}

function clearSession() {
  localStorage.removeItem(sessionKey);
}

function isLoggedIn() {
  return getSession() !== null;
}

function isAdmin() {
  const s = getSession();
  return s && s.role === 'admin';
}

function isCustomer() {
  const s = getSession();
  return s && s.role === 'customer';
}

function requireAuth(role) {
  const s = getSession();
  if (!s) {
    window.location.href = 'login.html';
    return null;
  }
  if (role && s.role !== role) {
    window.location.href = s.role === 'admin' ? 'admin.html' : 'customer.html';
    return null;
  }
  return s;
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const role = document.querySelector('input[name="loginRole"]:checked');

  if (!role) {
    showLoginError('Please select a role.');
    return;
  }

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password && u.role === role.value);

  if (!user) {
    showLoginError('Invalid email, password, or role mismatch.');
    return;
  }

  setSession(user);

  if (user.role === 'admin') {
    window.location.href = 'admin.html';
  } else {
    window.location.href = 'customer.html';
  }
}

function showLoginError(msg) {
  const el = document.getElementById('loginError');
  if (el) {
    el.textContent = msg;
    el.style.display = 'block';
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;
  const role = document.querySelector('input[name="regRole"]:checked');

  if (!name || !email || !password || !confirm) {
    showRegError('Please fill in all fields.');
    return;
  }

  if (!role) {
    showRegError('Please select a role.');
    return;
  }

  if (password.length < 6) {
    showRegError('Password must be at least 6 characters.');
    return;
  }

  if (password !== confirm) {
    showRegError('Passwords do not match.');
    return;
  }

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    showRegError('An account with this email already exists.');
    return;
  }

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    email,
    password,
    role: role.value,
  };

  users.push(newUser);
  saveUsers(users);
  setSession(newUser);

  if (newUser.role === 'admin') {
    window.location.href = 'admin.html';
  } else {
    window.location.href = 'customer.html';
  }
}

function showRegError(msg) {
  const el = document.getElementById('regError');
  if (el) {
    el.textContent = msg;
    el.style.display = 'block';
  }
}

function handleLogout() {
  clearSession();
  window.location.href = 'index.html';
}

function updateHeaderForAuth() {
  const user = getSession();
  const navAuth = document.getElementById('navAuth');
  if (navAuth) {
    if (user) {
      const dashboardLink = user.role === 'admin' ? 'admin.html' : 'customer.html';
      navAuth.innerHTML = `
        <a href="${dashboardLink}" class="nav-user-btn"><i class="fas fa-${user.role === 'admin' ? 'shield-alt' : 'user'}"></i> ${user.name}</a>
        <a href="#" onclick="handleLogout()" class="nav-logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
      `;
    } else {
      navAuth.innerHTML = `
        <a href="login.html" class="nav-login-btn"><i class="fas fa-sign-in-alt"></i> Login</a>
        <a href="register.html" class="nav-register-btn"><i class="fas fa-user-plus"></i> Register</a>
      `;
    }
  }

  const userDropdown = document.querySelector('.user-dropdown');
  const dropdownMenu = document.getElementById('userMenu');
  if (!userDropdown || !dropdownMenu) return;

  if (user) {
    const firstLetter = user.name.charAt(0).toUpperCase();
    const avatarSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%232e7d32'/%3E%3Ctext x='20' y='26' text-anchor='middle' font-size='18' font-weight='bold' fill='white' font-family='Arial'%3E${firstLetter}%3C/text%3E%3C/svg%3E`;

    const userIcon = userDropdown.querySelector('i.fa-user');
    if (userIcon) {
      userIcon.style.display = 'none';
    }

    let avatarImg = userDropdown.querySelector('.user-avatar');
    if (!avatarImg) {
      avatarImg = document.createElement('img');
      avatarImg.className = 'user-avatar';
      avatarImg.alt = user.name;
      avatarImg.onclick = function() { toggleUserMenu(); };
      userDropdown.insertBefore(avatarImg, dropdownMenu);
    }
    avatarImg.src = avatarSvg;
    avatarImg.style.display = 'block';

    dropdownMenu.innerHTML = `
      <div style="padding:12px 18px;border-bottom:1px solid var(--border);">
        <div style="font-weight:600;font-size:14px;">${user.name}</div>
        <div style="font-size:12px;color:var(--text-light);text-transform:capitalize;">${user.role}</div>
      </div>
      ${user.role === 'admin'
        ? '<a href="admin.html"><i class="fas fa-shield-alt"></i> Admin Panel</a>'
        : '<a href="customer.html"><i class="fas fa-user"></i> My Account</a>'
      }
      <a href="index.html"><i class="fas fa-home"></i> Home</a>
      <a href="#" onclick="handleLogout()" style="color:#e53935;"><i class="fas fa-sign-out-alt"></i> Logout</a>
    `;
  } else {
    const userIcon = userDropdown.querySelector('i.fa-user');
    if (userIcon) userIcon.style.display = '';

    const avatarImg = userDropdown.querySelector('.user-avatar');
    if (avatarImg) avatarImg.style.display = 'none';

    dropdownMenu.innerHTML = `
      <a href="login.html"><i class="fas fa-sign-in-alt"></i> Login</a>
      <a href="register.html"><i class="fas fa-user-plus"></i> Register</a>
    `;
  }
}
