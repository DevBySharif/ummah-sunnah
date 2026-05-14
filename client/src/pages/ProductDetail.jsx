import { useParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';
import SEOMeta from '../components/common/SEOMeta';
import productService from '../services/productService';
import reviewService from '../services/reviewService';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useAuthStore } from '../store/authStore';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const inWishlist = useWishlistStore((state) => state.items.some((item) => item.id === product?.id || item._id === product?._id));
  const user = useAuthStore((state) => state.user);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviews.length;
  }, [reviews]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const productResponse = await productService.getProductBySlug(slug);
        setProduct(productResponse);
        if (productResponse?._id) {
          const reviewResponse = await reviewService.getReviews(productResponse._id);
          setReviews(reviewResponse);
        }
      } catch (err) {
        setError(err?.response?.data?.message || err.message || 'Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [slug]);

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    if (!product?._id) return;

    setSubmittingReview(true);
    setReviewMessage('');

    try {
      await reviewService.submitReview(product._id, { rating, comment });
      const updatedReviews = await reviewService.getReviews(product._id);
      setReviews(updatedReviews);
      setComment('');
      setRating(5);
      setReviewMessage('Thank you for your review.');
    } catch (err) {
      setReviewMessage(err?.response?.data?.message || err.message || 'Unable to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <p className="px-6 py-16">Loading...</p>;
  if (error) return <p className="px-6 py-16 text-red-600">{error}</p>;

  return (
    <main className="px-6 py-16 sm:px-12">
      <SEOMeta
        title={`${product?.name || 'Product Detail'} | Ummah Sunnah`}
        description={product?.description || 'Discover product details, features and ratings from Ummah Sunnah.'}
      />
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
          <div className="space-y-6">
            <div className="relative">
              <img src={product.images?.[0] || '/logo.png'} alt={product.name} loading="lazy" className="rounded-3xl object-cover" />
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute right-5 top-5 rounded-full bg-white/90 p-3 text-secondary shadow-sm hover:bg-secondary/10"
              >
                <HeartIcon className={`h-6 w-6 ${inWishlist ? 'fill-secondary stroke-secondary text-secondary' : 'text-zinc-600'}`} />
              </button>
            </div>
            <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-secondary">{product.category}</p>
                <h1 className="mt-3 text-4xl font-display font-semibold text-primary">{product.name}</h1>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-2xl font-semibold text-secondary">BDT {product.price}</p>
                <p className="text-sm text-zinc-600">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
              </div>
              <p className="text-zinc-700 leading-7">{product.description}</p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => addItem(product)} className="rounded-full bg-secondary px-8 py-3 text-sm font-semibold text-darkSurface">
                  Add to cart
                </button>
                <button onClick={() => toggleWishlist(product)} className="rounded-full border border-secondary px-8 py-3 text-sm font-semibold text-secondary">
                  {inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
                </button>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-zinc-900">Product rating</h2>
              <p className="mt-3 text-3xl font-semibold text-secondary">{averageRating.toFixed(1)} / 5</p>
              <p className="mt-2 text-sm text-zinc-600">Based on {reviews.length} review{reviews.length === 1 ? '' : 's'}</p>
            </div>
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-zinc-900">Customer reviews</h2>
              {reviews.length === 0 ? (
                <p className="mt-4 text-zinc-600">No reviews yet. Be the first to write one.</p>
              ) : (
                <div className="mt-4 space-y-4">
                  {reviews.map((review) => (
                    <div key={review._id} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-semibold text-zinc-900">{review.user?.name || review.user?.email || 'Customer'}</p>
                        <p className="text-sm text-secondary">{review.rating}★</p>
                      </div>
                      <p className="mt-3 text-sm text-zinc-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-zinc-900">Leave a review</h2>
          {user ? (
            <form onSubmit={handleReviewSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
                <label className="text-sm font-medium text-zinc-700">Rating</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                >
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>{value} stars</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
                <label className="text-sm font-medium text-zinc-700">Comment</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                  className="w-full rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                  placeholder="Share your experience with this product"
                />
              </div>
              {reviewMessage && <p className="text-sm text-secondary">{reviewMessage}</p>}
              <button
                type="submit"
                disabled={submittingReview}
                className="rounded-3xl bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary/90 disabled:cursor-not-allowed disabled:bg-zinc-300"
              >
                Submit review
              </button>
            </form>
          ) : (
            <p className="mt-6 text-zinc-600">Please log in to leave a review.</p>
          )}
        </section>
      </div>
    </main>
  );
}
