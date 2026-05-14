import { HeartIcon } from '@heroicons/react/24/outline';
import Button from '../common/Button';
import formatCurrency from '../../utils/formatCurrency';
import { useWishlistStore } from '../../store/wishlistStore';

export default function ProductCard({ product, onAddToCart }) {
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const inWishlist = useWishlistStore((state) => state.items.some((item) => item.id === product.id || item._id === product._id));

  return (
    <article className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <img src={product.images?.[0] || '/logo.png'} alt={product.name} loading="lazy" className="h-72 w-full object-cover" />
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-secondary shadow-sm transition hover:bg-secondary/10"
        >
          <HeartIcon className={`h-6 w-6 ${inWishlist ? 'fill-secondary stroke-secondary text-secondary' : 'text-zinc-600'}`} />
        </button>
      </div>
      <div className="space-y-3 p-5">
        <h3 className="font-semibold text-lg text-primary">{product.name}</h3>
        <p className="text-sm text-zinc-600">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg text-secondary">{formatCurrency(product.price)}</span>
          <Button variant="secondary" onClick={() => onAddToCart(product)}>Add</Button>
        </div>
      </div>
    </article>
  );
}
