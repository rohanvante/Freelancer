// frontend/src/services/authService.js
import API_BASE_URL from './api';

const TOKEN_KEY = 'fh_token';
const USER_KEY = 'fh_user';

async function request(path, body) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.status = res.status;
    throw err;
  }
  return data;
}

export default {
  async login({ email, password }) {
    const data = await request('/auth/login', { email, password });
    if (data.token) {
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user || {}));
    }
    return data;
  },

  async register({ email, password, role = 'freelancer', name = '' }) {
    const data = await request('/auth/register', { email, password, role, name });
    // optional: auto-login after register
    if (data.token) {
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user || {}));
    }
    return data;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  getUser() {
    const raw = localStorage.getItem(USER_KEY);
    try { return raw ? JSON.parse(raw) : null; } catch { return null; }
  },

  authHeader() {
    const t = localStorage.getItem(TOKEN_KEY);
    return t ? { Authorization: `Bearer ${t}` } : {};
  },

  isLoggedIn() {
    return !!localStorage.getItem(TOKEN_KEY);
  }
};
