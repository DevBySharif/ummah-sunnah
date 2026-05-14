import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';

export default function Navbar() {
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const openCart = useUIStore((state) => state.openCart);
  const theme = useUIStore((state) => state.theme);
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    clearAuth();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur dark:bg-darkSurface/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-display tracking-tight text-primary">Ummah Sunnah</Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-text">
          <Link to="/shop">Shop</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          {user ? (
            <>
              <Link to="/profile">Profile</Link>
              <button onClick={handleLogout} className="rounded-full border border-secondary px-3 py-1 text-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="rounded-full border border-secondary px-3 py-1 text-secondary">
                Register
              </Link>
            </>
          )}
          <button onClick={toggleTheme} className="rounded-full border border-secondary px-3 py-1 text-secondary">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button onClick={openCart} className="rounded-full bg-secondary px-3 py-1 text-darkSurface">Cart</button>
        </nav>
      </div>
    </header>
  );
}
