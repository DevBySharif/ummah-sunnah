import { create } from 'zustand';

const getInitialUser = () => {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem('ummah_sunnah_user'));
  } catch {
    return null;
  }
};

const getInitialToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ummah_sunnah_token');
};

export const useAuthStore = create((set) => ({
  user: getInitialUser(),
  token: getInitialToken(),
  setUser: (user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('ummah_sunnah_user', JSON.stringify(user));
    }
    set({ user });
  },
  setToken: (token) => {
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('ummah_sunnah_token', token);
      } else {
        localStorage.removeItem('ummah_sunnah_token');
      }
    }
    set({ token });
  },
  clearAuth: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('ummah_sunnah_user');
      localStorage.removeItem('ummah_sunnah_token');
    }
    set({ user: null, token: null });
  },
}));
