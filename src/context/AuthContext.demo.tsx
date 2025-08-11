import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DEMO_USER } from '@/config/demo';

type DemoUser = { uid: string; email?: string | null; displayName?: string | null };

type AuthContextType = {
  user: DemoUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: false,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulo “user logged in” sapo hapet app-i
    setUser(DEMO_USER);
    setIsLoading(false);
  }, []);

  const login = async () => setUser(DEMO_USER);
  const register = async () => setUser(DEMO_USER);
  const logout = async () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
