import { useEffect, useRef } from 'react';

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

export default function Testimonials() {
  const testimonials = [
    {
      quote: 'The quality of attars from Ummah Sunnah is truly exceptional. Every purchase feels like a luxurious spiritual experience.',
      author: 'Fatima A.',
      rating: 5,
    },
    {
      quote: 'Beautiful packaging, authentic products, and a genuinely Islamic shopping experience. Highly recommended for those seeking premium attars.',
      author: 'Ahmed M.',
      rating: 5,
    },
    {
      quote: 'The fragrance notes are remarkable. This is exactly what luxury Islamic shopping should feel like - elegant, authentic, and meaningful.',
      author: 'Aisha K.',
      rating: 5,
    },
  ];

  const containerRef = useRef(null);
  useIntersectionObserver(containerRef);

  return (
    <section className="relative bg-luxury-dark text-luxury-cream px-6 py-24 sm:px-12 border-t border-luxury-gold/10 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 islamic-pattern opacity-20" />
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-luxury-gold/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-luxury-gold/3 rounded-full blur-[60px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 flex justify-center">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-luxury-gold/70 font-semibold mb-3">Testimonials</p>
          <h2 className="text-responsive-lg font-heading font-semibold text-luxury-cream mb-4">
            Loved by the Ummah
          </h2>
          <p className="text-luxury-cream/60 max-w-xl mx-auto">
            Hear what our valued customers have to say about their experience with us
          </p>

          {/* Arabic calligraphy decorative element - Bismillah */}
          <div className="mt-8 flex justify-center">
            <div className="relative">
              <span className="text-5xl text-luxury-gold/10 font-arabic calligraphy-pulse">﷽</span>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-6 h-6 text-luxury-gold/20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial cards */}
        <div ref={containerRef} className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8 transition-all duration-500 hover:border-luxury-gold/40 hover:bg-white/[0.04] fade-up"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              {/* Decorative quote mark */}
              <div className="mb-6 text-6xl text-luxury-gold/10 font-heading leading-none">"</div>

              {/* Quote text */}
              <p className="text-luxury-cream/80 text-base leading-relaxed italic font-light mb-8">
                {testimonial.quote}
              </p>

              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-luxury-gold"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="pt-6 border-t border-luxury-gold/10">
                <p className="font-heading font-semibold text-luxury-gold text-lg">{testimonial.author}</p>
                <p className="text-xs text-luxury-cream/40 mt-1 uppercase tracking-wider">Verified Customer</p>
              </div>

              {/* Hover glow effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}