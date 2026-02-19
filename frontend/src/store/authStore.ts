import { create } from 'zustand';
import type { UserProfile } from '../types/user.types';
import {
  getTokenFromSession,
  saveTokenToSession,
  clearTokenFromSession,
} from '../utils/tokenUtils';

interface AuthState {
  token: string | null;
  user: UserProfile | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: UserProfile | null) => void;
  logout: () => void;
  loadFromSession: () => string | null;
  setUser: (user: UserProfile | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  setAuth: (token, user) => {
    saveTokenToSession(token);
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    clearTokenFromSession();
    set({ token: null, user: null, isAuthenticated: false });
  },

  loadFromSession: () => {
    const token = getTokenFromSession();
    if (token) {
      set({ token, isAuthenticated: true });
    }
    return token;
  },

  setUser: (user) => set({ user }),
}));
