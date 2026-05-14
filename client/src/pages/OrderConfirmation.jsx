import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import orderService from '../services/orderService';

export default function OrderConfirmation() {
  const [query] = useSearchParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const orderId = query.get('orderId');
  const status = query.get('status');

  useEffect(() => {
    const loadOrder = async () => {
      if (!orderId) {
        setError('No order ID provided.');
        setLoading(false);
        return;
      }

      try {
        const response = await orderService.getOrderById(orderId);
        setOrder(response);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || 'Unable to fetch order details.');
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  if (loading) {
    return (
      <main className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          <p className="text-zinc-600">Loading order details...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm text-center">
          <h1 className="text-3xl font-display font-semibold text-primary">Order confirmation</h1>
          <p className="mt-4 text-red-600">{error}</p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">
            Return to shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-display font-semibold text-primary">Order confirmed</h1>
        <p className="mt-4 text-zinc-600">
          Thank you! Your order <span className="font-semibold">#{order._id || order.id}</span> {status === 'failed' ? 'could not be completed.' : 'is being processed.'}
        </p>
        {status === 'failed' && (
          <div className="mt-4 rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Payment did not complete. Please try again or contact support.
          </div>
        )}
        <div className="mt-8 space-y-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
          <div>
            <h2 className="text-sm uppercase tracking-wide text-zinc-500">Payment method</h2>
            <p className="mt-2 text-zinc-900">{order.paymentMethod || 'SSLCommerz'}</p>
          </div>
          <div>
            <h2 className="text-sm uppercase tracking-wide text-zinc-500">Order status</h2>
            <p className="mt-2 text-zinc-900">{order.orderStatus || 'Pending'}</p>
          </div>
          <div>
            <h2 className="text-sm uppercase tracking-wide text-zinc-500">Payment status</h2>
            <p className="mt-2 text-zinc-900">{order.paymentStatus || 'Pending'}</p>
          </div>
          <div>
            <h2 className="text-sm uppercase tracking-wide text-zinc-500">Total amount</h2>
            <p className="mt-2 text-zinc-900">BDT {(order.totalAmount || 0).toFixed(2)}</p>
          </div>
        </div>
        <Link to="/orders" className="btn-primary mt-6 inline-flex">
          View your orders
        </Link>
      </div>
    </main>
  );
}
