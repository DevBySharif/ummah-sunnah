import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

export default function Wishlist() {
  const items = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-display font-semibold text-primary">Wishlist</h1>
        {items.length === 0 ? (
          <p className="mt-4 text-zinc-600">Your wishlist is empty. Add products while browsing to save them for later.</p>
        ) : (
          <div className="mt-8 space-y-4">
            {items.map((item) => (
              <div key={item.id || item._id} className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-zinc-900">{item.name}</p>
                  <p className="text-sm text-zinc-600">{item.category}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button onClick={() => addItem(item)} className="rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-darkSurface">Add to cart</button>
                  <button onClick={() => toggleWishlist(item)} className="rounded-full border border-secondary px-5 py-2 text-sm text-secondary">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
