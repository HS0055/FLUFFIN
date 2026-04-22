import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from './api';

const AuthCtx = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null = checking, false = unauth, object = authed
  const [booted, setBooted] = useState(false);

  const refresh = useCallback(async () => {
    // Only probe auth on admin routes — avoids noisy 401 on the public landing page.
    if (!window.location.pathname.startsWith('/admin')) {
      setUser(false);
      setBooted(true);
      return;
    }
    try {
      const { data } = await api.get('/auth/me');
      setUser(data);
    } catch {
      setUser(false);
    } finally {
      setBooted(true);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    if (data?.access_token) localStorage.setItem('fluffin_token', data.access_token);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try { await api.post('/auth/logout'); } catch { /* ignore */ }
    localStorage.removeItem('fluffin_token');
    setUser(false);
  };

  return (
    <AuthCtx.Provider value={{ user, booted, login, logout, refresh }}>
      {children}
    </AuthCtx.Provider>
  );
};

export const useAuth = () => useContext(AuthCtx);
