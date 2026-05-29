import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import {
  clearAuthToken,
  getAuthToken,
  getMe,
  loginWithEmail,
  saveAuthToken,
} from '@/lib/auth';
import type { LoginRequest, User } from '@/types/auth';

type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

type AuthContextValue = {
  status: AuthStatus;
  token: string | null;
  user: User | null;
  login: (payload: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const logout = useCallback(async () => {
    await clearAuthToken();
    setToken(null);
    setUser(null);
    setStatus('anonymous');
  }, []);

  const refreshUser = useCallback(async () => {
    const storedToken = token ?? (await getAuthToken());

    if (!storedToken) {
      setToken(null);
      setUser(null);
      setStatus('anonymous');
      return;
    }

    try {
      const nextUser = await getMe(storedToken);
      setToken(storedToken);
      setUser(nextUser);
      setStatus('authenticated');
    } catch {
      await clearAuthToken();
      setToken(null);
      setUser(null);
      setStatus('anonymous');
    }
  }, [token]);

  const login = useCallback(async (payload: LoginRequest) => {
    const response = await loginWithEmail(payload);
    await saveAuthToken(response.access_token);
    setToken(response.access_token);
    setUser(response.user);
    setStatus('authenticated');
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const value = useMemo(
    () => ({
      status,
      token,
      user,
      login,
      logout,
      refreshUser,
    }),
    [status, token, user, login, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

