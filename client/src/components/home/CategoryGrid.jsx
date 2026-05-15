import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../utils/constants';

function useIntersectionObserver(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-up');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15, ...options });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);
}

export default function CategoryGrid() {
  const containerRef = useRef(null);
  useIntersectionObserver(containerRef);

  const categories = [
    { name: 'Attar', description: 'Pure, alcohol-free natural fragrances', icon: '🌸' },
    { name: 'Miswak', description: 'Natural teeth cleaning sticks', icon: '🌿' },
    { name: 'Hijab', description: 'Elegant modest fashion essentials', icon: '🧕' },
    { name: 'Abaya', description: 'Timeless modest elegance', icon: '👗' },
    { name: 'Books', description: 'Islamic literature & guides', icon: '📖' },
    { name: 'Sunnah Essentials', description: 'Products based on Prophet\'s way', icon: '☪️' },
  ];

  return (
    <section className="relative bg-luxury-dark text-luxury-cream px-6 py-20 sm:px-12 border-t border-luxury-gold/10 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 islamic-pattern opacity-30" />

      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-luxury-gold/3 rounded-full blur-[60px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 flex justify-center">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-luxury-gold/70 font-semibold mb-3">Discover</p>
          <h2 className="text-responsive-lg font-heading font-semibold text-luxury-cream mb-4">
            Shop By Category
          </h2>
          <p className="text-luxury-cream/60 max-w-xl mx-auto">
            Explore our curated collections of premium attars and Islamic lifestyle products
          </p>
        </div>

        {/* Category Grid */}
        <div ref={containerRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, idx) => (
            <Link
              key={category.name}
              to={`/shop?category=${category.name}`}
              className="group relative overflow-hidden rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8 transition-all duration-500 hover:border-luxury-gold/40 hover:bg-white/[0.05] fade-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Islamic arch decoration at top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-8 border-t border-l-x border-r border-luxury-gold/10 rounded-b-3xl" />

              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="relative mb-6 text-4xl transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                {category.icon}
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-xl font-heading font-semibold text-luxury-gold group-hover:text-luxury-cream transition-colors duration-300 mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-luxury-cream/60 group-hover:text-luxury-cream/80 transition-colors duration-300">
                  {category.description}
                </p>

                {/* Hover reveal arrow */}
                <div className="mt-6 flex items-center gap-2 text-luxury-gold/60 group-hover:text-luxury-gold transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0">
                  <span className="text-sm font-medium">Explore</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-luxury-gold/20 rounded-tr" />
              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-luxury-gold/20 rounded-tl" />
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-luxury-gold/20 rounded-br" />
              <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-luxury-gold/20 rounded-bl" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}