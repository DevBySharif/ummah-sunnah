import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openCart = useUIStore((state) => state.openCart);
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const cartCount = useCartStore((state) => state.items.reduce((total, item) => total + (item.qty || 1), 0));
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavVisible(false);
      } else {
        setNavVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleLogout = () => {
    clearAuth();
    setDropdownOpen(false);
    navigate('/login');
  };

  const userName = user?.name || user?.displayName || user?.email || 'Account';
  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        navVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-luxury-dark/70 backdrop-blur-xl border-b border-luxury-gold/10" />

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-heading font-semibold tracking-widest text-luxury-gold hover:text-luxury-cream transition-all duration-300 relative group"
        >
          <span className="relative z-10">UMMAH SUNNAH</span>
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-luxury-gold group-hover:w-full transition-all duration-300" />
        </Link>

        {/* Center Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-body">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative text-luxury-cream/80 hover:text-luxury-gold transition-all duration-300 group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Right Navigation - Cart & Auth */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-luxury-gold/20 text-luxury-gold hover:border-luxury-gold/60 hover:bg-luxury-gold/10 transition-all duration-300 group"
          >
            <ShoppingBagIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-luxury-gold text-luxury-dark text-xs font-semibold animate-pulse-gold">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth & User Menu */}
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((open) => !open)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-luxury-gold/20 text-luxury-cream hover:border-luxury-gold/40 hover:bg-luxury-gold/5 transition-all duration-300"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-luxury-gold to-luxury-gold/70 text-luxury-dark text-xs font-semibold">
                  {initials}
                </span>
                <span className="text-sm font-medium hidden sm:inline">{userName.split(' ')[0]}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 rounded-xl border border-luxury-gold/20 bg-luxury-dark/95 backdrop-blur-xl p-2 shadow-2xl shadow-luxury-gold/10 animate-fade-in">
                  {['Profile', 'Orders', 'Wishlist'].map((item) => (
                    <Link
                      key={item}
                      to={`/${item.toLowerCase()}`}
                      onClick={() => setDropdownOpen(false)}
                      className="block rounded-lg px-4 py-3 text-sm text-luxury-cream hover:bg-luxury-gold/10 hover:text-luxury-gold transition-all duration-300"
                    >
                      My {item}
                    </Link>
                  ))}
                  {user?.role === 'admin' && (
                    <>
                      <div className="my-2 h-[1px] bg-luxury-gold/20" />
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="block rounded-lg px-4 py-3 text-sm text-luxury-gold hover:bg-luxury-gold/10 font-semibold transition-all duration-300"
                      >
                        Admin Dashboard
                      </Link>
                    </>
                  )}
                  <div className="my-2 h-[1px] bg-luxury-gold/20" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-lg bg-luxury-gold/10 px-4 py-3 text-left text-sm font-semibold text-luxury-gold hover:bg-luxury-gold/20 transition-all duration-300"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/login"
                className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 text-sm font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg border border-luxury-gold/30 px-4 py-2 text-luxury-gold hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 text-sm font-medium hover-gold-glow"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`w-6 h-[2px] bg-luxury-cream transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-[2px] bg-luxury-cream transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[2px] bg-luxury-cream transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-luxury-dark/95 backdrop-blur-xl border-b border-luxury-gold/10 transition-all duration-300 overflow-hidden ${
        mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <nav className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className="text-luxury-cream/80 hover:text-luxury-gold transition-all duration-300 text-lg font-body"
            >
              {link.label}
            </Link>
          ))}
          {!user && (
            <>
              <div className="h-[1px] bg-luxury-gold/20 my-2" />
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-luxury-cream/70 hover:text-luxury-gold">Login</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="text-luxury-gold">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}