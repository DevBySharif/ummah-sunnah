import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import orderService from '../services/orderService';
import paymentService from '../services/paymentService';

export default function Checkout() {
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [shippingAddress, setShippingAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0),
    [cartItems]
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!shippingAddress.trim() || !phone.trim()) {
      setError('Please enter both shipping address and phone number.');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty. Add products before checking out.');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        items: cartItems.map((item) => ({
          product: item.id || item._id,
          quantity: item.qty || 1,
          price: item.price || 0,
        })),
        shippingAddress,
        phone,
        totalAmount,
        paymentMethod: 'sslcommerz',
      };

      const order = await orderService.placeOrder(orderPayload);
      const payment = await paymentService.initiateSslCommerzPayment(order._id || order.id);

      if (payment?.url) {
        clearCart();
        window.location.href = payment.url;
      } else {
        setError('Failed to initiate payment. Please try again.');
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Checkout failed.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Checkout</h1>
          <p className="mt-4 text-zinc-600">Your cart is empty.</p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Checkout</h1>
          <p className="mt-4 text-zinc-600">Complete your purchase and proceed securely with SSLCommerz.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-zinc-700">Shipping address</label>
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                rows={4}
                placeholder="Enter your shipping address"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-700">Phone number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                placeholder="01XXXXXXXXX"
              />
            </div>

            {error && <p className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-3xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-zinc-300"
            >
              {loading ? 'Processing payment...' : `Pay BDT ${totalAmount.toFixed(2)}`}
            </button>
          </form>
        </section>

        <aside className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          <h2 className="text-2xl font-semibold text-zinc-900">Order summary</h2>
          <div className="mt-6 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id || item._id} className="flex items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-4">
                <div>
                  <p className="font-semibold text-zinc-900">{item.name || item.title}</p>
                  <p className="text-sm text-zinc-500">Qty: {item.qty || 1}</p>
                </div>
                <p className="font-semibold text-zinc-900">BDT {(item.price || 0) * (item.qty || 1)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center justify-between text-sm text-zinc-500">
              <span>Subtotal</span>
              <span>BDT {totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
