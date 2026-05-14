import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import orderService from '../../services/orderService';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderService.getOrders();
        setOrders(response);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Orders</h1>
          <p className="mt-2 text-zinc-600">Review and manage orders placed by customers.</p>

          {loading ? (
            <div className="mt-8 text-zinc-600">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 text-zinc-600">
              No orders found.
            </div>
          ) : (
            <div className="mt-8 overflow-x-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <table className="min-w-full divide-y divide-zinc-200">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Order ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Customer</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {orders.map((order) => (
                    <tr key={order._id || order.id}>
                      <td className="px-6 py-4 text-sm text-zinc-900">{order._id || order.id}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{order.user?.email || 'Unknown'}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-zinc-900">BDT {(order.totalAmount || 0).toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{order.orderStatus || 'Pending'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
