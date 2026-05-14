import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuthStore } from '../store/authStore';

export default function useAuth() {
  const setUser = useAuthStore((state) => state.setUser);
  const setToken = useAuthStore((state) => state.setToken);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('ummah_sunnah_token');
      if (token) {
        setToken(token);
      }

      const storedUser = localStorage.getItem('ummah_sunnah_user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Unable to parse stored auth user', error);
        }
      }
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const storedUser = typeof window !== 'undefined' ? localStorage.getItem('ummah_sunnah_user') : null;
        let parsedStored = null;
        if (storedUser) {
          try {
            parsedStored = JSON.parse(storedUser);
          } catch (error) {
            parsedStored = null;
          }
        }

        const nextUser = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          ...(parsedStored?.role ? { role: parsedStored.role } : {}),
        };
        setUser(nextUser);
      } else {
        clearAuth();
      }
    });

    return unsubscribe;
  }, [setUser, setToken, clearAuth]);
}
