import { createContext, useContext, useMemo, useState } from 'react';
import { login as loginRequest, register as registerRequest } from '../api';

const STORAGE_KEY = 'kas-saku-session';
const AuthContext = createContext(null);

function readSession() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch { return null; }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  function saveSession(next) {
    setSession(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  }

  async function login(username, password) {
    const result = await loginRequest(username, password);
    saveSession({ token: result.token, username });
    return result;
  }

  async function register(username, password) {
    await registerRequest(username, password);
    return login(username, password);
  }

  function logout() {
    setSession(null);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }

  const value = useMemo(() => ({ session, login, register, logout }), [session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth harus dipakai di dalam AuthProvider');
  return value;
}
