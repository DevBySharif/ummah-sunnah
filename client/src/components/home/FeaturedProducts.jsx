import { useEffect, useRef } from 'react';
import ProductGrid from '../product/ProductGrid';

function useIntersectionObserver(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-up');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);
}

export default function FeaturedProducts({ products, onAddToCart }) {
  const headerRef = useRef(null);
  useIntersectionObserver(headerRef);

  return (
    <section className="relative space-y-8 px-6 py-20 sm:px-12 bg-luxury-dark border-t border-luxury-gold/10 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/3 rounded-full blur-[80px]" />

      <div ref={headerRef} className="mx-auto max-w-7xl fade-up">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-[1px] w-8 bg-luxury-gold" />
              <p className="text-xs uppercase tracking-[0.2em] text-luxury-gold/70 font-semibold">Featured</p>
            </div>
            <h2 className="text-responsive-lg font-heading font-semibold text-luxury-cream mb-3">
              Best Selling Attars
            </h2>
            <p className="text-luxury-cream/60 max-w-md">
              Discover our most loved fragrances from the finest attars collection
            </p>
          </div>
          <a
            href="/shop"
            className="group inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-cream transition-colors duration-300"
          >
            <span className="text-sm font-medium">View All</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        <ProductGrid products={products} onAddToCart={onAddToCart} />
      </div>
    </section>
  );
}