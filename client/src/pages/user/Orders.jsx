import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import orderService from '../../services/orderService';

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderService.getOrders();
        setOrders(response);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || 'Unable to load orders.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span>/</span>
              <span>Your Orders</span>
            </div>
            <p className="text-xs">Track order history and recent purchases.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-secondary px-4 py-2 text-sm text-secondary hover:bg-secondary/10"
          >
            Back
          </button>
        </div>
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-4xl font-display font-semibold text-primary">Your Orders</h1>
          <p className="mt-2 text-zinc-600">Review purchases made with your account.</p>
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
              <p className="text-zinc-600">Loading your orders...</p>
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-10 shadow-sm">
              <p className="text-red-700">{error}</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
              <p className="text-zinc-600">You have not placed any orders yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <table className="min-w-full divide-y divide-zinc-200">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Order ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {orders.map((order) => (
                    <tr key={order._id || order.id}>
                      <td className="px-6 py-4 text-sm text-zinc-900">{order._id || order.id}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{new Date(order.createdAt).toLocaleDateString()}</td>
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
