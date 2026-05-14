from pathlib import Path

files = {
    '.gitignore': '''node_modules/
client/node_modules/
server/node_modules/
client/dist/
.DS_Store
.env
.env.local
.env.development
.env.production
npm-debug.log*
yarn-debug.log*
yarn-error.log*
coverage/
''',
    'README.md': '''# Ummah Sunnah

Professional Islamic e-commerce scaffold for premium attar and lifestyle products.

## Structure

- `client/` - React + Vite + Tailwind frontend
- `server/` - Node.js + Express backend

## Setup

1. Install frontend dependencies: `cd client && npm install`
2. Install backend dependencies: `cd server && npm install`
3. Copy `.env.example` files and configure environment variables.
4. Run frontend: `npm run dev` from `client`
5. Run backend: `npm run dev` from `server`

## Notes

This scaffold includes a clean structure for product pages, auth, admin routes, and API endpoints.
''',
    'UMMAH_SUNNAH_MASTER_PROMPT.md': '''Ummah Sunnah master prompt: production-grade Islamic attar and lifestyle e-commerce website with React, Vite, Tailwind, Express, Firebase Auth, MongoDB Atlas, SSLCommerz, and premium Islamic branding.
''',
    'client/package.json': '''{
  "name": "ummah-sunnah-client",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@headlessui/react": "^2.7.2",
    "@heroicons/react": "^2.0.18",
    "axios": "^1.5.0",
    "firebase": "^10.11.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.14.1",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.5.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.4",
    "vite": "^5.4.0"
  }
}
''',
    'client/vite.config.js': '''import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4170,
  },
});
''',
    'client/tailwind.config.js': '''/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A2E',
        secondary: '#C9A84C',
        accent: '#E8D5A3',
        surface: '#F7F3EC',
        darkSurface: '#0F0F1A',
        success: '#2D7A4F',
      },
      boxShadow: {
        glow: '0 0 30px rgba(201,168,76,0.18)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        arabic: ['"Noto Naskh Arabic"', 'serif'],
        arabicDisplay: ['"Amiri"', 'serif'],
      },
    },
  },
  plugins: [],
};
''',
    'client/postcss.config.js': '''export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
''',
    'client/.env.example': '''VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_API_BASE_URL=http://localhost:5000/api
''',
    'client/index.html': '''<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ummah Sunnah — Spreading Sunnah</title>
    <link rel="icon" href="/favicon.ico" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Amiri&family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@500;700&family=Noto+Naskh+Arabic:wght@400;700&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-surface text-text">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
''',
    'client/public/favicon.ico': '',
    'client/public/logo.png': '',
    'client/src/main.jsx': '''import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import './styles/animations.css';
import './styles/islamic-patterns.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
''',
    'client/src/App.jsx': '''import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes/AppRouter';
import { useUIStore } from './store/uiStore';
import CartDrawer from './components/cart/CartDrawer';

function App() {
  const { theme } = useUIStore();

  return (
    <div className={theme === 'dark' ? 'bg-darkSurface text-white' : 'bg-surface text-text'}>
      <BrowserRouter>
        <AppRouter />
        <CartDrawer />
      </BrowserRouter>
    </div>
  );
}

export default App;
''',
    'client/src/routes/AppRouter.jsx': '''import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import OrderConfirmation from '../pages/OrderConfirmation';
import About from '../pages/About';
import Contact from '../pages/Contact';
import FAQ from '../pages/FAQ';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Profile from '../pages/user/Profile';
import Orders from '../pages/user/Orders';
import Wishlist from '../pages/user/Wishlist';
import Dashboard from '../pages/admin/Dashboard';
import Products from '../pages/admin/Products';
import OrdersAdmin from '../pages/admin/Orders';
import Users from '../pages/admin/Users';
import BlogAdmin from '../pages/admin/Blog';
import Analytics from '../pages/admin/Analytics';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:slug" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/products" element={<Products />} />
      <Route path="/admin/orders" element={<OrdersAdmin />} />
      <Route path="/admin/users" element={<Users />} />
      <Route path="/admin/blog" element={<BlogAdmin />} />
      <Route path="/admin/analytics" element={<Analytics />} />
    </Routes>
  );
}

export default AppRouter;
''',
    'client/src/config/firebase.js': '''import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
''',
    'client/src/store/uiStore.js': '''import create from 'zustand';

export const useUIStore = create((set) => ({
  theme: 'light',
  cartOpen: false,
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  setCartOpen: (open) => set({ cartOpen: open }),
}));
''',
    'client/src/store/cartStore.js': '''import create from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  addItem: (product) => set((state) => {
    const existing = state.items.find((item) => item.id === product.id);
    if (existing) {
      return {
        items: state.items.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item),
      };
    }
    return { items: [...state.items, { ...product, qty: 1 }] };
  }),
  removeItem: (productId) => set((state) => ({ items: state.items.filter((item) => item.id !== productId) })),
  clearCart: () => set({ items: [] }),
}));
''',
    'client/src/store/authStore.js': '''import create from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
''',
    'client/src/store/wishlistStore.js': '''import create from 'zustand';

export const useWishlistStore = create((set) => ({
  items: [],
  toggleWishlist: (product) => set((state) => {
    const exists = state.items.some((item) => item.id === product.id);
    return { items: exists ? state.items.filter((item) => item.id !== product.id) : [...state.items, product] };
  }),
}));
''',
    'client/src/store/uiStore.js': '''import create from 'zustand';

export const useUIStore = create((set) => ({
  theme: 'light',
  cartOpen: false,
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
}));
''',
    'client/src/hooks/useAuth.js': '''import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuthStore } from '../store/authStore';

export default function useAuth() {
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user ? { uid: user.uid, email: user.email, displayName: user.displayName } : null);
    });
    return unsubscribe;
  }, [setUser]);
}
''',
    'client/src/hooks/useProducts.js': '''import { useEffect, useState } from 'react';
import productService from '../services/productService';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await productService.getProducts();
        setProducts(data);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return { products, loading };
}
''',
    'client/src/hooks/useCart.js': '''import { useCartStore } from '../store/cartStore';

export default function useCart() {
  return useCartStore();
}
''',
    'client/src/hooks/useWishlist.js': '''import { useWishlistStore } from '../store/wishlistStore';

export default function useWishlist() {
  return useWishlistStore();
}
''',
    'client/src/hooks/useScrollAnimation.js': '''import { useEffect } from 'react';

export default function useScrollAnimation(selector = '.fade-in') {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('enter');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector]);
}
''',
    'client/src/services/api.js': '''import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  return config;
});

export default api;
''',
    'client/src/services/productService.js': '''import api from './api';

const productService = {
  getProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },
  getProductBySlug: async (slug) => {
    const response = await api.get(`/products/${slug}`);
    return response.data;
  },
};

export default productService;
''',
    'client/src/services/authService.js': '''import api from './api';

const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
};

export default authService;
''',
    'client/src/services/orderService.js': '''import api from './api';

const orderService = {
  placeOrder: async (order) => {
    const response = await api.post('/orders', order);
    return response.data;
  },
  getOrders: async () => {
    const response = await api.get('/orders');
    return response.data;
  },
};

export default orderService;
''',
    'client/src/services/blogService.js': '''import api from './api';

const blogService = {
  getPosts: async () => {
    const response = await api.get('/blogs');
    return response.data;
  },
};

export default blogService;
''',
    'client/src/services/paymentService.js': '''import api from './api';

const paymentService = {
  checkout: async (payload) => {
    const response = await api.post('/payment/checkout', payload);
    return response.data;
  },
};

export default paymentService;
''',
    'client/src/utils/formatCurrency.js': '''export default function formatCurrency(amount) {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT' }).format(amount);
}
''',
    'client/src/utils/constants.js': '''export const CATEGORIES = ['Attar', 'Miswak', 'Hijab', 'Abaya', 'Books', 'Sunnah Essentials'];
export const SITE_TITLE = 'Ummah Sunnah';
export const SITE_TAGLINE = 'Spreading Sunnah';
''',
    'client/src/utils/islamicQuotes.js': '''export const islamicQuotes = [
  'Indeed, the best of people are those who are most beneficial to people.',
  'Speak good or remain silent.',
  'A kind word is charity.',
];
''',
    'client/src/utils/validators.js': '''export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const required = (value) => Boolean(value && value.toString().trim());
''',
    'client/src/components/common/Navbar.jsx': '''import { Link } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';

export default function Navbar() {
  const { theme, toggleTheme, openCart } = useUIStore();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur dark:bg-darkSurface/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-display tracking-tight text-primary">Ummah Sunnah</Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-text">
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <button onClick={toggleTheme} className="rounded-full border border-secondary px-3 py-1 text-secondary">{theme === 'dark' ? 'Light' : 'Dark'}</button>
          <button onClick={openCart} className="rounded-full bg-secondary px-3 py-1 text-darkSurface">Cart</button>
        </nav>
      </div>
    </header>
  );
}
''',
    'client/src/components/common/Footer.jsx': '''export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-surface py-10 text-sm text-text">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:justify-between">
        <div>
          <h2 className="font-display text-lg">Ummah Sunnah</h2>
          <p className="max-w-md leading-7 text-zinc-700">A premium Islamic marketplace for attar, sunnah products, and lifestyle essentials.</p>
        </div>
        <div className="grid gap-2 text-sm text-zinc-600">
          <span>Trust · Quality · Sunnah</span>
          <span>support@ummah-sunnah.com</span>
          <span>© 2026 Ummah Sunnah</span>
        </div>
      </div>
    </footer>
  );
}
''',
    'client/src/components/common/Button.jsx': '''export default function Button({ variant = 'primary', children, className = '', ...props }) {
  const styles = {
    primary: 'rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-darkSurface shadow-glow hover:bg-[#b08c36]',
    secondary: 'rounded-full border border-secondary px-5 py-2 text-sm text-secondary hover:bg-secondary/10',
    ghost: 'rounded-full px-5 py-2 text-sm text-text hover:bg-black/5',
  };

  return (
    <button className={`${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
''',
    'client/src/components/common/Modal.jsx': '''export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-xl rounded-3xl border border-black/10 bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose} className="text-lg">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
''',
    'client/src/components/common/Loader.jsx': '''export default function Loader() {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="relative h-16 w-16 animate-spin rounded-full border-4 border-secondary border-t-transparent"></div>
    </div>
  );
}
''',
    'client/src/components/common/Toast.jsx': '''export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 rounded-2xl bg-primary px-5 py-3 text-sm text-white shadow-xl">{message}</div>
  );
}
''',
    'client/src/components/common/SEOMeta.jsx': '''import { Helmet } from 'react-helmet';

export default function SEOMeta({ title, description }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}
''',
    'client/src/components/product/ProductCard.jsx': '''import Button from '../common/Button';
import formatCurrency from '../../utils/formatCurrency';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <img src={product.images?.[0] || '/logo.png'} alt={product.name} className="h-72 w-full object-cover" />
      <div className="space-y-3 p-5">
        <h3 className="font-semibold text-lg text-primary">{product.name}</h3>
        <p className="text-sm text-zinc-600">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg text-secondary">{formatCurrency(product.price)}</span>
          <Button variant="secondary" onClick={() => onAddToCart(product)}>Add</Button>
        </div>
      </div>
    </article>
  );
}
''',
    'client/src/components/product/ProductGrid.jsx': '''import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id || product._id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
''',
    'client/src/components/product/ProductFilter.jsx': '''import { CATEGORIES } from '../../utils/constants';

export default function ProductFilter({ category, onCategoryChange }) {
  return (
    <aside className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Filter</h2>
      <div className="space-y-2">
        {CATEGORIES.map((item) => (
          <button key={item} onClick={() => onCategoryChange(item)} className="block w-full rounded-2xl border px-4 py-3 text-left text-sm text-text hover:bg-secondary/10">
            {item}
          </button>
        ))}
      </div>
    </aside>
  );
}
''',
    'client/src/components/product/StarRating.jsx': '''export default function StarRating({ rating = 0 }) {
  return (
    <div className="flex items-center gap-1 text-secondary">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>{index < Math.round(rating) ? '★' : '☆'}</span>
      ))}
    </div>
  );
}
''',
    'client/src/components/cart/CartDrawer.jsx': '''import { useCartStore } from '../../store/cartStore';
import Button from '../common/Button';

export default function CartDrawer() {
  const { items, cartOpen, closeCart, removeItem } = useCartStore((state) => ({
    items: state.items,
    cartOpen: state.open,
    closeCart: state.closeCart,
    removeItem: state.removeItem,
  }));

  return (
    <aside className={`${cartOpen ? 'right-0' : '-right-full'} fixed top-0 z-50 h-full w-full max-w-md border-l border-black/10 bg-surface p-6 shadow-2xl transition-all md:w-96`}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Your Cart</h2>
        <button onClick={closeCart} className="text-lg">×</button>
      </div>
      <div className="mt-6 space-y-4">
        {items.length === 0 ? <p className="text-zinc-600">Your cart is empty.</p> : items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-black/10 bg-white p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-zinc-600">Qty: {item.qty}</p>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-sm text-secondary">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Button variant="primary" className="w-full">Checkout</Button>
      </div>
    </aside>
  );
}
''',
    'client/src/components/cart/CartItem.jsx': '''export default function CartItem({ item, onRemove }) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-black/10 bg-white p-4">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-zinc-600">Qty: {item.qty}</p>
      </div>
      <button onClick={() => onRemove(item.id)} className="text-secondary">Remove</button>
    </div>
  );
}
''',
    'client/src/components/home/HeroSection.jsx': '''import Button from '../common/Button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(201,168,76,0.2),transparent_35%)] px-6 py-20 text-center text-primary sm:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 uppercase tracking-[0.3em] text-sm text-secondary">Spreading Sunnah</p>
        <h1 className="mb-6 text-5xl font-display font-semibold leading-tight">Premium Islamic attar and lifestyle essentials for a sunnah-centered home.</h1>
        <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-zinc-700">Curated products for devout Muslims seeking a clean, spiritual, and elegant shopping experience.</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button variant="primary">Shop Collection</Button>
          <Button variant="ghost">Discover More</Button>
        </div>
      </div>
    </section>
  );
}
''',
    'client/src/components/home/FeaturedProducts.jsx': '''import ProductGrid from '../product/ProductGrid';

export default function FeaturedProducts({ products, onAddToCart }) {
  return (
    <section className="space-y-6 px-6 py-16 sm:px-12">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Featured</p>
          <h2 className="text-3xl font-display font-semibold text-primary">Popular Sunnah products</h2>
        </div>
      </div>
      <ProductGrid products={products} onAddToCart={onAddToCart} />
    </section>
  );
}
''',
    'client/src/components/home/CategoryGrid.jsx': '''import { CATEGORIES } from '../../utils/constants';

export default function CategoryGrid() {
  return (
    <section className="bg-darkSurface text-white px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-3xl font-display font-semibold">Shop by category</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <div key={category} className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
              <h3 className="text-xl font-semibold">{category}</h3>
              <p className="mt-3 text-sm text-white/80">Handpicked products rooted in sunnah.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
''',
    'client/src/components/home/WhyUs.jsx': '''export default function WhyUs() {
  return (
    <section className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-secondary">Why Ummah Sunnah</p>
        <h2 className="mt-3 text-3xl font-display font-semibold text-primary">Trust, quality, and sunnah values in every order.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {['Curated Attar', 'Secure Checkout', 'Sunnah Packaging'].map((item) => (
            <div key={item} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <h3 className="font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-zinc-600">A premium experience shaped for the devout shopper.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
''',
    'client/src/components/home/Testimonials.jsx': '''export default function Testimonials() {
  return (
    <section className="bg-surface px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Testimonials</p>
          <h2 className="text-3xl font-display font-semibold text-primary">Loved by the Ummah</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {['Excellent quality and fast delivery.', 'Feels spiritual and premium.', 'Beautiful packaging with sunnah notes.'].map((quote) => (
            <div key={quote} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <p className="leading-7 text-zinc-700">“{quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
''',
    'client/src/components/home/NewsletterBanner.jsx': '''import Button from '../common/Button';

export default function NewsletterBanner() {
  return (
    <section className="rounded-[2rem] border border-black/10 bg-primary px-6 py-14 text-white sm:px-12">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-display font-semibold">Stay connected to the sunnah lifestyle.</h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm text-white/80">Receive exclusive product drops, dua reminders, and spiritual guides.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input type="email" placeholder="Enter your email" className="rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 outline-none" />
          <Button variant="secondary">Subscribe</Button>
        </div>
      </div>
    </section>
  );
}
''',
    'client/src/components/admin/AdminSidebar.jsx': '''import { Link } from 'react-router-dom';

export default function AdminSidebar() {
  return (
    <aside className="w-72 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
      <nav className="space-y-3 text-sm text-zinc-700">
        <Link to="/admin/dashboard" className="block rounded-2xl px-4 py-3 hover:bg-secondary/10">Dashboard</Link>
        <Link to="/admin/products" className="block rounded-2xl px-4 py-3 hover:bg-secondary/10">Products</Link>
        <Link to="/admin/orders" className="block rounded-2xl px-4 py-3 hover:bg-secondary/10">Orders</Link>
        <Link to="/admin/users" className="block rounded-2xl px-4 py-3 hover:bg-secondary/10">Users</Link>
        <Link to="/admin/blog" className="block rounded-2xl px-4 py-3 hover:bg-secondary/10">Blog</Link>
        <Link to="/admin/analytics" className="block rounded-2xl px-4 py-3 hover:bg-secondary/10">Analytics</Link>
      </nav>
    </aside>
  );
}
''',
    'client/src/components/admin/StatCard.jsx': '''export default function StatCard({ title, value }) {
  return (
    <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
      <p className="text-sm text-zinc-500">{title}</p>
      <p className="mt-3 text-3xl font-semibold text-primary">{value}</p>
    </div>
  );
}
''',
    'client/src/components/admin/OrderTable.jsx': '''export default function OrderTable({ orders = [] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface text-zinc-600">
          <tr>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t border-black/5">
              <td className="px-4 py-4">#{order.id}</td>
              <td className="px-4 py-4">{order.customer}</td>
              <td className="px-4 py-4">{order.status}</td>
              <td className="px-4 py-4">{order.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
''',
    'client/src/pages/Home.jsx': '''import HeroSection from '../components/home/HeroSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CategoryGrid from '../components/home/CategoryGrid';
import WhyUs from '../components/home/WhyUs';
import Testimonials from '../components/home/Testimonials';
import NewsletterBanner from '../components/home/NewsletterBanner';
import useProducts from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';

export default function Home() {
  const { products, loading } = useProducts();
  const addItem = useCartStore((state) => state.addItem);

  return (
    <main>
      <HeroSection />
      <WhyUs />
      <CategoryGrid />
      <section className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-display font-semibold text-primary">Discover our best sellers</h2>
          {loading ? <p>Loading products...</p> : <FeaturedProducts products={products.slice(0, 6)} onAddToCart={addItem} />}
        </div>
      </section>
      <Testimonials />
      <NewsletterBanner />
    </main>
  );
}
''',
    'client/src/pages/Shop.jsx': '''import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import useProducts from '../hooks/useProducts';
import { useState } from 'react';
import { useCartStore } from '../store/cartStore';

export default function Shop() {
  const { products, loading } = useProducts();
  const addItem = useCartStore((state) => state.addItem);
  const [category, setCategory] = useState('');
  const filtered = category ? products.filter((product) => product.category === category) : products;

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Shop</p>
            <h1 className="text-4xl font-display font-semibold text-primary">Explore our collection</h1>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <ProductFilter category={category} onCategoryChange={setCategory} />
          {loading ? <p>Loading products...</p> : <ProductGrid products={filtered} onAddToCart={addItem} />}
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/ProductDetail.jsx': '''import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import productService from '../services/productService';
import { useCartStore } from '../store/cartStore';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function fetch() {
      const response = await productService.getProductBySlug(slug);
      setProduct(response);
    }
    fetch();
  }, [slug]);

  if (!product) return <p className="px-6 py-16">Loading...</p>;

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
        <img src={product.images?.[0] || '/logo.png'} alt={product.name} className="rounded-3xl object-cover" />
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">{product.category}</p>
            <h1 className="mt-3 text-4xl font-display font-semibold text-primary">{product.name}</h1>
          </div>
          <p className="text-2xl font-semibold text-secondary">BDT {product.price}</p>
          <p className="text-zinc-700 leading-7">{product.description}</p>
          <button onClick={() => addItem(product)} className="rounded-full bg-secondary px-8 py-3 text-sm font-semibold text-darkSurface">Add to cart</button>
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/Cart.jsx': '''import { useCartStore } from '../store/cartStore';
import CartItem from '../components/cart/CartItem';

export default function Cart() {
  const items = useCartStore((state) => state.items);
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-3xl font-display font-semibold text-primary">Shopping Cart</h1>
        {items.length === 0 ? <p>Your cart is empty.</p> : items.map((item) => <CartItem key={item.id} item={item} onRemove={() => {}} />)}
      </div>
    </main>
  );
}
''',
    'client/src/pages/Checkout.jsx': '''export default function Checkout() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Checkout</h1>
        <p className="mt-4 text-zinc-600">Checkout flow will be integrated with SSLCommerz and order APIs.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/OrderConfirmation.jsx': '''export default function OrderConfirmation() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm text-center">
        <h1 className="text-3xl font-display font-semibold text-primary">Order Confirmed</h1>
        <p className="mt-4 text-zinc-600">Thank you for shopping with Ummah Sunnah. We are preparing your order with care.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/About.jsx': '''export default function About() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-4xl font-display font-semibold text-primary">About Ummah Sunnah</h1>
        <p className="text-zinc-700 leading-8">Ummah Sunnah is a premium Islamic marketplace dedicated to spreading sunnah-aligned lifestyle products, crafted for devout Muslims seeking authenticity, quality, and spiritual elegance.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/Contact.jsx': '''export default function Contact() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Contact</h1>
        <p className="mt-4 text-zinc-600">Reach us for wholesale, product support, or partnerships.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/FAQ.jsx': '''export default function FAQ() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-4xl font-display font-semibold text-primary">FAQ</h1>
        <p className="text-zinc-700 leading-8">Frequently asked questions will be displayed here for shipping, payments, and product authenticity.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/auth/Login.jsx': '''export default function Login() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-md rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Login</h1>
      </div>
    </main>
  );
}
''',
    'client/src/pages/auth/Register.jsx': '''export default function Register() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-md rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Register</h1>
      </div>
    </main>
  );
}
''',
    'client/src/pages/auth/ForgotPassword.jsx': '''export default function ForgotPassword() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-md rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Forgot Password</h1>
      </div>
    </main>
  );
}
''',
    'client/src/pages/user/Profile.jsx': '''export default function Profile() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Profile</h1>
      </div>
    </main>
  );
}
''',
    'client/src/pages/user/Orders.jsx': '''export default function Orders() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-4xl font-display font-semibold text-primary">Your Orders</h1>
        <p className="text-zinc-600">Order history and tracking information will appear here.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/user/Wishlist.jsx': '''export default function Wishlist() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-4xl font-display font-semibold text-primary">Wishlist</h1>
        <p className="text-zinc-600">Saved products and favorites for later shopping.</p>
      </div>
    </main>
  );
}
''',
    'client/src/pages/admin/Dashboard.jsx': '''import AdminSidebar from '../../components/admin/AdminSidebar';
import StatCard from '../../components/admin/StatCard';

export default function Dashboard() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-8">
          <div className="grid gap-6 md:grid-cols-3">
            <StatCard title="Total Orders" value="1,220" />
            <StatCard title="Revenue" value="BDT 512k" />
            <StatCard title="Active Users" value="8,940" />
          </div>
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/admin/Products.jsx': '''import AdminSidebar from '../../components/admin/AdminSidebar';

export default function Products() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-6 rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Products</h1>
          <p className="text-zinc-600">Admin product CRUD interface.</p>
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/admin/Orders.jsx': '''import AdminSidebar from '../../components/admin/AdminSidebar';
import OrderTable from '../../components/admin/OrderTable';

export default function Orders() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div>
          <OrderTable orders={[]} />
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/admin/Users.jsx': '''import AdminSidebar from '../../components/admin/AdminSidebar';

export default function Users() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Users</h1>
          <p className="text-zinc-600">View and manage user roles and accounts.</p>
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/admin/Blog.jsx': '''import AdminSidebar from '../../components/admin/AdminSidebar';

export default function Blog() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Blog CMS</h1>
          <p className="text-zinc-600">Create and publish blog posts for spiritual lifestyle content.</p>
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/pages/admin/Analytics.jsx': '''import AdminSidebar from '../../components/admin/AdminSidebar';

export default function Analytics() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Analytics</h1>
          <p className="text-zinc-600">Sales, traffic, and product performance dashboards.</p>
        </div>
      </div>
    </main>
  );
}
''',
    'client/src/styles/globals.css': '''@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  background: #F7F3EC;
  color: #1C1C1C;
}

* {
  box-sizing: border-box;
}

.fade-in {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.9s ease, transform 0.9s ease;
}

.fade-in.enter {
  opacity: 1;
  transform: translateY(0);
}
''',
    'client/src/styles/animations.css': '''@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.shimmer {
  background: linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.1) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.8s linear infinite;
}
''',
    'client/src/styles/islamic-patterns.css': '''.pattern-grid {
  background-image: radial-gradient(circle, rgba(201,168,76,0.08) 1px, transparent 1px);
  background-size: 24px 24px;
}
''',
    'server/package.json': '''{
  "name": "ummah-sunnah-server",
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  },
  "dependencies": {
    "bcrypt": "^5.1.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.3",
    "express-rate-limit": "^7.0.0",
    "express-validator": "^7.0.1",
    "helmet": "^7.0.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^7.4.0",
    "nodemailer": "^7.0.0",
    "firebase-admin": "^12.3.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
''',
    'server/.env.example': '''MONGODB_URI=
PORT=5000
JWT_SECRET=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
GMAIL_USER=
GMAIL_PASS=
''',
    'server/server.js': '''import app from './src/app.js';
import { loadEnv } from './src/config/env.js';
import connectDB from './src/config/db.js';

loadEnv();
connectDB();

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
''',
    'server/src/app.js': '''import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import orderRoutes from './routes/order.routes.js';
import blogRoutes from './routes/blog.routes.js';
import userRoutes from './routes/user.routes.js';
import newsletterRoutes from './routes/newsletter.routes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/users', userRoutes);
app.use('/api/newsletter', newsletterRoutes);

app.use(errorHandler);

export default app;
''',
    'server/src/config/env.js': '''import dotenv from 'dotenv';

export function loadEnv() {
  dotenv.config();
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required');
  }
}
''',
    'server/src/config/db.js': '''import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed', error);
    process.exit(1);
  }
};

export default connectDB;
''',
    'server/src/config/firebase-admin.js': '''import admin from 'firebase-admin';

const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export default admin;
''',
    'server/src/models/User.model.js': '''import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  address: [{ type: String }],
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  firebaseUID: { type: String, required: true, unique: true },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
''',
    'server/src/models/Product.model.js': '''import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  price: { type: Number, required: true },
  discountPrice: Number,
  category: String,
  subcategory: String,
  images: [String],
  stock: { type: Number, default: 0 },
  weight: String,
  fragrance: String,
  ingredients: String,
  isFeatured: { type: Boolean, default: false },
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 },
  },
  tags: [String],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
''',
    'server/src/models/Order.model.js': '''import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    qty: Number,
    price: Number,
  }],
  shippingAddress: String,
  paymentMethod: String,
  paymentStatus: String,
  orderStatus: { type: String, default: 'pending' },
  totalAmount: Number,
  deliveryCharge: Number,
  coupon: String,
  trackingNumber: String,
  sslcommerzTransactionId: String,
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
''',
    'server/src/models/Review.model.js': '''import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
  isVerifiedPurchase: { type: Boolean, default: false },
  isApproved: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Review', reviewSchema);
''',
    'server/src/models/Blog.model.js': '''import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true },
  content: String,
  excerpt: String,
  coverImage: String,
  author: String,
  category: String,
  tags: [String],
  isPublished: { type: Boolean, default: false },
  publishedAt: Date,
  readTime: String,
}, { timestamps: true });

export default mongoose.model('Blog', blogSchema);
''',
    'server/src/models/Category.model.js': '''import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: String,
});

export default mongoose.model('Category', categorySchema);
''',
    'server/src/models/Newsletter.model.js': '''import mongoose from 'mongoose';

const newsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
}, { timestamps: true });

export default mongoose.model('Newsletter', newsletterSchema);
''',
    'server/src/controllers/auth.controller.js': '''export const register = (req, res) => {
  res.json({ message: 'Register endpoint placeholder' });
};

export const login = (req, res) => {
  res.json({ message: 'Login endpoint placeholder' });
};
''',
    'server/src/controllers/product.controller.js': '''import Product from '../models/Product.model.js';

export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isActive: true });
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    res.json(product);
  } catch (error) {
    next(error);
  }
};
''',
    'server/src/controllers/order.controller.js': '''export const createOrder = (req, res) => {
  res.json({ message: 'Order endpoint placeholder' });
};
''',
    'server/src/controllers/blog.controller.js': '''export const getBlogs = (req, res) => {
  res.json([]);
};
''',
    'server/src/controllers/user.controller.js': '''export const getUsers = (req, res) => {
  res.json([]);
};
''',
    'server/src/controllers/newsletter.controller.js': '''export const subscribeNewsletter = (req, res) => {
  res.json({ message: 'Subscribed' });
};
''',
    'server/src/routes/auth.routes.js': '''import { Router } from 'express';
import { login, register } from '../controllers/auth.controller.js';

const router = Router();
router.post('/login', login);
router.post('/register', register);
export default router;
''',
    'server/src/routes/product.routes.js': '''import { Router } from 'express';
import { getProducts, getProductBySlug } from '../controllers/product.controller.js';

const router = Router();
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
export default router;
''',
    'server/src/routes/order.routes.js': '''import { Router } from 'express';
import { createOrder } from '../controllers/order.controller.js';

const router = Router();
router.post('/', createOrder);
export default router;
''',
    'server/src/routes/blog.routes.js': '''import { Router } from 'express';
import { getBlogs } from '../controllers/blog.controller.js';

const router = Router();
router.get('/', getBlogs);
export default router;
''',
    'server/src/routes/user.routes.js': '''import { Router } from 'express';
import { getUsers } from '../controllers/user.controller.js';

const router = Router();
router.get('/', getUsers);
export default router;
''',
    'server/src/routes/newsletter.routes.js': '''import { Router } from 'express';
import { subscribeNewsletter } from '../controllers/newsletter.controller.js';

const router = Router();
router.post('/', subscribeNewsletter);
export default router;
''',
    'server/src/middleware/errorHandler.js': '''export default function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
}
''',
    'server/src/middleware/auth.middleware.js': '''export default function authMiddleware(req, res, next) {
  next();
}
''',
    'server/src/middleware/admin.middleware.js': '''export default function adminMiddleware(req, res, next) {
  next();
}
''',
    'server/src/middleware/validate.middleware.js': '''export default function validateMiddleware(req, res, next) {
  next();
}
''',
    'server/src/middleware/rateLimiter.js': '''import rateLimit from 'express-rate-limit';

export default rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
''',
    'server/src/middleware/upload.middleware.js': '''export default function uploadMiddleware(req, res, next) {
  next();
}
''',
    'server/src/services/email.service.js': '''import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export async function sendOrderConfirmation(to, subject, html) {
  return transporter.sendMail({
    from: process.env.GMAIL_USER,
    to,
    subject,
    html,
  });
}
''',
    'server/src/services/payment.service.js': '''export async function createSslcommerzPayment(payload) {
  return { success: true, payload };
}
''',
    'server/src/services/storage.service.js': '''export default function uploadToStorage(file) {
  return Promise.resolve({ url: '' });
}
''',
    'server/src/utils/apiResponse.js': '''export function successResponse(res, data, message = 'Success') {
  return res.json({ success: true, message, data });
}
export function errorResponse(res, message = 'Error', status = 400) {
  return res.status(status).json({ success: false, message });
}
''',
    'server/src/utils/asyncHandler.js': '''export default function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
''',
    'server/src/utils/pagination.js': '''export function paginate(query, { page = 1, limit = 10 }) {
  const skip = (page - 1) * limit;
  return query.skip(skip).limit(limit);
}
''',
}

for path, content in files.items():
    file_path = Path(path)
    file_path.parent.mkdir(parents=True, exist_ok=True)
    file_path.write_text(content, encoding='utf-8')

print('Skeleton created successfully.')
