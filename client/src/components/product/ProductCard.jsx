import { useState } from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import Toast from '../common/Toast';
import formatCurrency from '../../utils/formatCurrency';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

export default function ProductCard({ product, onAddToCart }) {
  const [toastMessage, setToastMessage] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const inWishlist = useWishlistStore((state) => state.items.some((item) => item.id === product.id || item._id === product._id));

  const handleAddToCart = (item) => {
    setIsAdding(true);
    const add = onAddToCart || addItem;
    add(item);
    setToastMessage(`${item.name} added to cart`);
    setTimeout(() => {
      setIsAdding(false);
      setToastMessage('');
    }, 2500);
  };

  return (
    <>
      <article className="group relative overflow-hidden rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 hover:border-luxury-gold/50 hover:shadow-[0_0_40px_rgba(201,168,76,0.15)] scale-hover">
        {/* Image container */}
        <div className="relative overflow-hidden h-72 bg-luxury-dark/50">
          <img
            src={product.images?.[0] || '/logo.png'}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover product-image-hover"
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/90 via-luxury-dark/30 to-transparent" />

          {/* Wishlist button */}
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className="absolute right-4 top-4 z-10 rounded-full bg-luxury-dark/40 backdrop-blur-sm p-2.5 border border-luxury-gold/20 text-luxury-gold/60 hover:border-luxury-gold hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300"
          >
            <HeartIcon
              className={`h-5 w-5 transition-all duration-300 ${
                inWishlist
                  ? 'fill-luxury-gold stroke-luxury-gold'
                  : 'stroke-luxury-cream/60'
              }`}
            />
          </button>

          {/* Category badge */}
          {product.category && (
            <div className="absolute left-4 top-4 px-3 py-1.5 bg-luxury-gold/10 backdrop-blur-sm border border-luxury-gold/20 rounded-full text-xs text-luxury-gold font-medium">
              {product.category}
            </div>
          )}

          {/* Sale badge */}
          {product.originalPrice && product.originalPrice > product.price && (
            <div className="absolute left-4 bottom-4 px-3 py-1 bg-red-500/80 backdrop-blur-sm rounded-full text-xs text-white font-semibold">
              Sale
            </div>
          )}
        </div>

        {/* Content */}
        <div className="relative p-5 space-y-4">
          {/* Title */}
          <Link to={`/product/${product._id || product.id}`}>
            <h3 className="font-heading text-lg font-semibold text-luxury-gold group-hover:text-luxury-cream transition-colors duration-300 line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Fragrance notes tags */}
          {product.notes && product.notes.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.notes.slice(0, 3).map((note, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2.5 py-1 text-xs rounded-full bg-luxury-gold/5 border border-luxury-gold/20 text-luxury-cream/70"
                >
                  {note}
                </span>
              ))}
              {product.notes.length > 3 && (
                <span className="inline-flex items-center px-2.5 py-1 text-xs rounded-full bg-luxury-gold/5 border border-luxury-gold/20 text-luxury-gold/60">
                  +{product.notes.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Price and button */}
          <div className="flex items-end justify-between pt-2">
            <div className="flex flex-col">
              <span className="font-heading text-2xl font-bold text-luxury-gold">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-luxury-cream/50 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            <button
              onClick={() => handleAddToCart(product)}
              disabled={isAdding}
              className="px-5 py-2.5 rounded-lg bg-luxury-gold text-luxury-dark font-semibold text-sm hover:bg-luxury-cream transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isAdding ? 'Added!' : 'Add'}
            </button>
          </div>
        </div>

        {/* Decorative corner elements */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-luxury-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-luxury-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </article>
      <Toast message={toastMessage} />
    </>
  );
}