import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import orderService from '../../services/orderService';
import productService from '../../services/productService';
import userService from '../../services/userService';
import blogService from '../../services/blogService';
import reviewService from '../../services/reviewService';

export default function Dashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    revenue: 0,
    products: 0,
    users: 0,
    blogs: 0,
    reviews: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [orders, products, users, posts, reviews] = await Promise.all([
          orderService.getOrders(),
          productService.getProducts(),
          userService.getUsers(),
          blogService.getAdminPosts(),
          reviewService.getAllReviews(),
        ]);

        const revenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

        setStats({
          orders: orders.length,
          revenue,
          products: products.length,
          users: users.length,
          blogs: posts.length,
          reviews: reviews.length,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-8">
          <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-display font-semibold text-primary">Admin Dashboard</h1>
            <p className="mt-2 text-zinc-600">Overview of sales, users, blog activity, and product reviews.</p>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <p className="text-zinc-600">Loading dashboard statistics...</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-wide text-zinc-500">Orders</p>
                <p className="mt-4 text-3xl font-semibold text-zinc-900">{stats.orders}</p>
              </div>
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-wide text-zinc-500">Revenue</p>
                <p className="mt-4 text-3xl font-semibold text-zinc-900">BDT {stats.revenue.toFixed(2)}</p>
              </div>
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-wide text-zinc-500">Products</p>
                <p className="mt-4 text-3xl font-semibold text-zinc-900">{stats.products}</p>
              </div>
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-wide text-zinc-500">Users</p>
                <p className="mt-4 text-3xl font-semibold text-zinc-900">{stats.users}</p>
              </div>
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-wide text-zinc-500">Blog Posts</p>
                <p className="mt-4 text-3xl font-semibold text-zinc-900">{stats.blogs}</p>
              </div>
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-wide text-zinc-500">Reviews</p>
                <p className="mt-4 text-3xl font-semibold text-zinc-900">{stats.reviews}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
