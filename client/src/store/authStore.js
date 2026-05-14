import create from 'zustand';

const initialUser = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('ummah_sunnah_user')) : null;
const initialToken = typeof window !== 'undefined' ? localStorage.getItem('ummah_sunnah_token') : null;

export const useAuthStore = create((set) => ({
  user: initialUser,
  token: initialToken,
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
