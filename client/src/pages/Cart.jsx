import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import { useCartStore } from '../store/cartStore';

export default function Cart() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const navigate = useNavigate();

  const total = useMemo(
    () => items.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0),
    [items]
  );

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-display font-semibold text-primary">Shopping Cart</h1>
          {items.length === 0 ? (
            <p className="mt-4 text-zinc-600">Your cart is empty. Add products from the shop to begin checkout.</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem key={item.id || item._id} item={item} onRemove={removeItem} />
              ))}
              <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-lg font-semibold">Total: BDT {total.toLocaleString()}</p>
                <div className="flex gap-3 flex-wrap">
                  <button onClick={() => navigate('/checkout')} className="rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-darkSurface">Proceed to checkout</button>
                  <button onClick={clearCart} className="rounded-full border border-secondary px-5 py-3 text-sm text-secondary">Clear cart</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
