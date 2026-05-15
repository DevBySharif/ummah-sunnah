import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';
import Button from '../common/Button';

export default function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const cartOpen = useUIStore((state) => state.cartOpen);
  const closeCart = useUIStore((state) => state.closeCart);
  const removeItem = useCartStore((state) => state.removeItem);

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
