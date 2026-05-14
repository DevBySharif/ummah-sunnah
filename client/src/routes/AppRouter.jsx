import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { RequireAuth, RequireAdmin } from '../components/common/RouteGuard';

const Home = lazy(() => import('../pages/Home'));
const Shop = lazy(() => import('../pages/Shop'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));
const Cart = lazy(() => import('../pages/Cart'));
const Checkout = lazy(() => import('../pages/Checkout'));
const OrderConfirmation = lazy(() => import('../pages/OrderConfirmation'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));
const FAQ = lazy(() => import('../pages/FAQ'));
const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const Profile = lazy(() => import('../pages/user/Profile'));
const Orders = lazy(() => import('../pages/user/Orders'));
const Wishlist = lazy(() => import('../pages/user/Wishlist'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const Products = lazy(() => import('../pages/admin/Products'));
const OrdersAdmin = lazy(() => import('../pages/admin/Orders'));
const Users = lazy(() => import('../pages/admin/Users'));
const BlogAdmin = lazy(() => import('../pages/admin/Blog'));
const Analytics = lazy(() => import('../pages/admin/Analytics'));
const Blog = lazy(() => import('../pages/Blog'));
const BlogPost = lazy(() => import('../pages/BlogPost'));

function AppRouter() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center px-6 py-16 text-zinc-600">Loading page…</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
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

        <Route element={<RequireAuth />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Route>

        <Route element={<RequireAdmin />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/products" element={<Products />} />
          <Route path="/admin/orders" element={<OrdersAdmin />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/blog" element={<BlogAdmin />} />
          <Route path="/admin/analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRouter;
