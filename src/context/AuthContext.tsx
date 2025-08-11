import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { app } from '@/config/firebase';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';

type AuthCtx = {
  user: User | { uid: string; email?: string; displayName?: string } | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | undefined>(undefined);

/**
 * DEV MODE: nqs është TRUE, aplikacioni anashkalon Firebase
 * dhe e konsideron user-in të futur brenda me një mock user.
 * Për ta rikthyer login-in real: ktheje në FALSE dhe re-start Metro.
 */
const DEV_BYPASS_AUTH = true;

const DEV_USER = {
  uid: 'dev-uid',
  email: 'test@example.com',
  displayName: 'Dev User',
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthCtx['user']>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (DEV_BYPASS_AUTH) {
      setUser(DEV_USER);
      setIsLoading(false);
      return;
    }

    const auth = getAuth(app);
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsLoading(false);
    });
    return unsub;
  }, []);

  const login = async (email: string, password: string) => {
    if (DEV_BYPASS_AUTH) {
      setUser({ ...DEV_USER, email });
      return;
    }
    const auth = getAuth(app);
    await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email: string, password: string) => {
    if (DEV_BYPASS_AUTH) {
      setUser({ ...DEV_USER, email });
      return;
    }
    const auth = getAuth(app);
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    if (DEV_BYPASS_AUTH) {
      setUser(null);
      return;
    }
    await signOut(getAuth(app));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
