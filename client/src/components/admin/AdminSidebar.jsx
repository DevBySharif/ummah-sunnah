import { Link } from 'react-router-dom';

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
