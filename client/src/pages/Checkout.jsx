import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import orderService from '../services/orderService';
import formatCurrency from '../utils/formatCurrency';

export default function Checkout() {
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0),
    [cartItems]
  );
  const shipping = subtotal > 0 ? 60 : 0;
  const totalAmount = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setError('Please fill in all required fields.');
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
          name: item.name,
          quantity: item.qty || 1,
          price: item.price || 0,
          image: item.images?.[0] || item.image,
        })),
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
        },
        shippingAddress: `${formData.name}, ${formData.address}, ${formData.city}${formData.postalCode ? ', ' + formData.postalCode : ''}`,
        phone: formData.phone,
        totalAmount,
        paymentMethod,
        subtotal,
        shipping,
      };

      const order = await orderService.placeOrder(orderPayload);

      setOrderId(order._id || order.id);
      clearCart();
      setSuccess(true);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="min-h-screen bg-luxury-dark px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-2xl rounded-2xl border border-luxury-gold/20 bg-white/[0.02] backdrop-blur-sm p-10 text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
              <svg className="h-8 w-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-heading font-semibold text-luxury-cream mb-4">Order Placed Successfully!</h1>
          <p className="text-luxury-cream/60 mb-2">Thank you for your order.</p>
          {orderId && (
            <p className="text-sm text-luxury-cream/40 mb-6">Order ID: {orderId}</p>
          )}
          <Link
            to="/orders"
            className="inline-flex items-center justify-center rounded-lg bg-luxury-gold px-8 py-3 text-sm font-semibold text-luxury-dark transition hover:bg-luxury-cream"
          >
            View My Orders
          </Link>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-luxury-dark px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-2xl rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-10 text-center">
          <div className="mb-6 text-5xl">🛒</div>
          <h1 className="text-3xl font-heading font-semibold text-luxury-cream mb-4">Your Cart is Empty</h1>
          <p className="text-luxury-cream/60 mb-6">Add some beautiful attars to get started.</p>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-luxury-gold px-8 py-3 text-sm font-semibold text-luxury-dark transition hover:bg-luxury-cream"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-luxury-dark px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-heading font-semibold text-luxury-cream mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Left: Form */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8">
              <h2 className="text-xl font-heading font-semibold text-luxury-cream mb-6">Contact Information</h2>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="input-luxury w-full"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-luxury w-full"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="input-luxury w-full"
                    placeholder="01XXXXXXXXX"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8">
              <h2 className="text-xl font-heading font-semibold text-luxury-cream mb-6">Shipping Address</h2>
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="input-luxury w-full"
                    placeholder="House/Flat, Road, Area"
                  />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="input-luxury w-full"
                      placeholder="Dhaka"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="input-luxury w-full"
                      placeholder="1000"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8">
              <h2 className="text-xl font-heading font-semibold text-luxury-cream mb-6">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-luxury-gold/20 bg-white/[0.02] p-5 transition hover:border-luxury-gold/40">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-5 w-5 accent-luxury-gold"
                  />
                  <div className="flex-1">
                    <span className="font-medium text-luxury-cream">Cash on Delivery (COD)</span>
                    <p className="text-sm text-luxury-cream/50">Pay when you receive your order</p>
                  </div>
                  <span className="text-lg">💵</span>
                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-luxury-gold/20 bg-white/[0.02] p-5 transition hover:border-luxury-gold/40">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="sslcommerz"
                    checked={paymentMethod === 'sslcommerz'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-5 w-5 accent-luxury-gold"
                  />
                  <div className="flex-1">
                    <span className="font-medium text-luxury-cream">SSLCommerz (Online Payment)</span>
                    <p className="text-sm text-luxury-cream/50">Pay securely with card, bKash, nagad</p>
                  </div>
                  <span className="text-lg">💳</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8 sticky top-24">
              <h2 className="text-xl font-heading font-semibold text-luxury-cream mb-6">Order Summary</h2>

              {/* Cart Items */}
              <div className="max-h-80 overflow-y-auto space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id || item._id} className="flex gap-4">
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-luxury-dark/50">
                      <img
                        src={item.images?.[0] || item.image || '/logo.png'}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-luxury-cream truncate">{item.name}</p>
                      <p className="text-sm text-luxury-cream/50">Qty: {item.qty || 1}</p>
                    </div>
                    <p className="font-semibold text-luxury-gold whitespace-nowrap">
                      {formatCurrency((item.price || 0) * (item.qty || 1))}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-luxury-gold/10 pt-4">
                <div className="flex justify-between text-sm text-luxury-cream/60">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-luxury-cream/60">
                  <span>Shipping</span>
                  <span>{formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-luxury-gold/10 pt-3 text-lg font-semibold">
                  <span className="text-luxury-cream">Total</span>
                  <span className="text-luxury-gold">{formatCurrency(totalAmount)}</span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full rounded-lg bg-luxury-gold py-4 text-sm font-semibold text-luxury-dark transition hover:bg-luxury-cream disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Place Order - ${formatCurrency(totalAmount)}`
                )}
              </button>

              <p className="mt-4 text-center text-xs text-luxury-cream/40">
                By placing an order, you agree to our Terms & Conditions
              </p>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}