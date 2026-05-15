import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/hero.css';

export default function HeroSection() {
  const containerRef = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bottles = [
    { delay: '0s', left: '5%', top: '20%', size: 50 },
    { delay: '1s', left: '15%', top: '60%', size: 35 },
    { delay: '2s', left: '85%', top: '25%', size: 45 },
    { delay: '0.5s', left: '90%', top: '70%', size: 30 },
    { delay: '1.5s', left: '50%', top: '10%', size: 40 },
    { delay: '2.5s', left: '75%', top: '55%', size: 38 },
    { delay: '3s', left: '25%', top: '80%', size: 28 },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-luxury-dark flex items-center justify-center"
    >
      {/* Deep dark background with gradient */}
      <div className="absolute inset-0 bg-luxury-dark" />

      {/* Gold radial gradient glow */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.12) 0%, rgba(10,10,15,0) 60%)',
        }}
      />

      {/* Animated gold orbs in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[100px] animate-pulse-gold" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-luxury-gold/3 rounded-full blur-[80px] pulse-gold" style={{ animationDelay: '1s' }} />
      </div>

      {/* Islamic geometric pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none islamic-pattern" />

      {/* Floating attar bottle silhouettes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {bottles.map((bottle, i) => (
          <div
            key={i}
            className="absolute bottle-float"
            style={{
              left: bottle.left,
              top: bottle.top,
              animationDelay: bottle.delay,
            }}
          >
            <svg
              width={bottle.size}
              height={bottle.size * 2}
              viewBox="0 0 40 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-luxury-gold"
              style={{ opacity: 0.15 }}
            >
              <path
                d="M15 10 L14 20 L14 65 Q14 72 20 72 Q26 72 26 65 L26 20 L25 10 Z"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M14 20 Q20 15 26 20"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              <circle cx="20" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path
                d="M18 72 L18 76 M22 72 L22 76"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Decorative top element - Islamic star pattern */}
        <div className="mb-8 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-luxury-gold/50" />
            <svg className="w-6 h-6 text-luxury-gold/40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
            </svg>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-luxury-gold/50" />
          </div>
        </div>

        {/* Main heading with shimmer animation */}
        <h1 className="mb-6 font-heading font-semibold leading-tight shimmer-heading text-responsive-xl">
          UMMAH SUNNAH
        </h1>

        {/* Tagline */}
        <p className="mb-6 text-xs sm:text-sm uppercase tracking-[0.3em] text-luxury-gold/80 font-body font-medium">
          The Art of Islamic Luxury Attar
        </p>

        {/* Main description */}
        <p className="mx-auto mb-12 max-w-2xl text-lg sm:text-xl text-luxury-cream/80 font-light leading-relaxed">
          Discover the finest collection of premium attars. Each fragrance tells a story of tradition, elegance, and spiritual refinement.
        </p>

        {/* CTA Buttons with luxury styling */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Link
            to="/shop"
            className="btn-luxury btn-luxury-primary group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Collection
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>

          <Link
            to="/about"
            className="btn-luxury btn-luxury-secondary"
          >
            Our Story
          </Link>
        </div>

        {/* Features pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {['100% Natural', 'Alcohol-Free', 'Handcrafted', 'Cruelty-Free'].map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-luxury-gold/20 text-luxury-cream/70 text-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold" />
              {feature}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex justify-center">
          <div className="flex flex-col items-center gap-2 text-luxury-gold/30">
            <span className="text-xs uppercase tracking-widest">Discover</span>
            <div className="scroll-indicator">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade gradient */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-luxury-dark via-luxury-dark/60 to-transparent pointer-events-none" />

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent" />
    </section>
  );
}