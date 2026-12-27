const AUTH_USERS_KEY = 'rybalka_users_v1';
const AUTH_CURRENT_KEY = 'rybalka_current_user_v1';

function loadUsers() {
  try { return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '{}'); } catch { return {}; }
}
function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}
function getCurrentUser() {
  return localStorage.getItem(AUTH_CURRENT_KEY) || null;
}
function setCurrentUser(name) {
  if (name) localStorage.setItem(AUTH_CURRENT_KEY, name);
  else localStorage.removeItem(AUTH_CURRENT_KEY);
}
function hashPassword(pwd) {
  let hash = 0;
  for (let i = 0; i < pwd.length; i++) {
    const chr = pwd.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0;
  }
  return 'h' + Math.abs(hash);
}
function registerUser(name, pwd) {
  name = name.trim();
  if (!name || !pwd) return { ok: false, error: 'Заполни имя и пароль' };
  if (name.length < 2) return { ok: false, error: 'Имя слишком короткое' };
  if (pwd.length < 4) return { ok: false, error: 'Пароль минимум 4 символа' };
  const users = loadUsers();
  if (users[name]) return { ok: false, error: 'Такое имя уже занято' };
  users[name] = { hash: hashPassword(pwd), created: Date.now() };
  saveUsers(users);
  setCurrentUser(name);
  return { ok: true };
}
function loginUser(name, pwd) {
  name = name.trim();
  const users = loadUsers();
  if (!users[name]) return { ok: false, error: 'Пользователь не найден' };
  if (users[name].hash !== hashPassword(pwd)) return { ok: false, error: 'Неверный пароль' };
  setCurrentUser(name);
  return { ok: true };
}
function logoutUser() { setCurrentUser(null); }
function userKey(baseKey) {
  const u = getCurrentUser();
  return u ? `${baseKey}__${u}` : baseKey;
}
function renderAuthHeader() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const old = document.getElementById('authNavBox');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'authNavBox';
  box.style.cssText = 'display:flex;align-items:center;gap:10px;';
  const u = getCurrentUser();
  if (u) {
    box.innerHTML = `<span style="font-size:13px;color:var(--muted);">👤 ${u}</span>
      <button class="btn btn-outline" style="padding:7px 12px;font-size:13px;" onclick="doLogout()">Выйти</button>`;
  } else {
    box.innerHTML = `<a href="./login.html" class="btn btn-outline" style="padding:7px 12px;font-size:13px;">Войти</a>`;
  }
  nav.appendChild(box);
}
function doLogout() {
  logoutUser();
  location.href = './index.html';
}
window.addEventListener('DOMContentLoaded', renderAuthHeader);
