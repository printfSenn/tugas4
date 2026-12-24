const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    let payload = {};
    try { payload = await response.json(); } catch {}
    if (!response.ok) throw new ApiError(payload.message || `Permintaan gagal (${response.status})`, response.status);
    return payload;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError') throw new ApiError('Server terlalu lama merespons. Coba lagi.', 408);
    throw new ApiError('Tidak dapat terhubung ke server Express. Pastikan backend sedang berjalan.', 0);
  } finally {
    window.clearTimeout(timeout);
  }
}

export function register(username, password) {
  return request('/auth/register', { method: 'POST', body: { username, password } });
}

export function login(username, password) {
  return request('/auth/login', { method: 'POST', body: { username, password } });
}

export function getTransactions(token, type) {
  const query = type && type !== 'all' ? `?type=${encodeURIComponent(type)}` : '';
  return request(`/transactions${query}`, { token });
}

export function createTransaction(token, transaction) {
  return request('/transactions', { method: 'POST', token, body: transaction });
}

export function deleteTransaction(token, id) {
  return request(`/transactions/${id}`, { method: 'DELETE', token });
}

export { API_BASE_URL };
