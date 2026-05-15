import { useEffect, useRef, useState } from 'react';

function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted.current) {
        hasStarted.current = true;
        const increment = target / (duration / 16);
        let current = 0;
        const interval = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(interval);
          } else {
            setCount(Math.floor(current));
          }
        }, 16);
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [count, ref];
}

export default function WhyUs() {
  const features = [
    {
      number: 500,
      suffix: '+',
      label: 'Happy Customers',
      description: 'Trusted by Muslims seeking authentic Islamic luxury fragrances',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      number: 100,
      suffix: '+',
      label: 'Premium Attars',
      description: 'Carefully curated collection of the finest natural fragrances',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
    {
      number: 24,
      suffix: '/7',
      label: 'Hour Support',
      description: 'Dedicated customer service available around the clock',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative px-6 py-24 sm:px-12 bg-luxury-dark border-t border-luxury-gold/10 overflow-hidden">
      {/* Background grain texture */}
      <div className="absolute inset-0 grain-texture opacity-30" />

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-luxury-gold/3 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-luxury-gold/3 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 flex justify-center">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-luxury-gold/70 font-semibold mb-3">Why Choose Us</p>
          <h2 className="text-responsive-lg font-heading font-semibold text-luxury-cream mb-4">
            Luxury With Purpose
          </h2>
          <p className="text-luxury-cream/60 max-w-2xl mx-auto">
            Experience the perfect blend of Islamic values, authentic craftsmanship, and luxury shopping
          </p>
        </div>

        {/* Feature cards with counters */}
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, idx) => {
            const [count, ref] = useCounter(feature.number);
            return (
              <div
                key={idx}
                ref={ref}
                className="group relative rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8 text-center transition-all duration-500 hover:border-luxury-gold/40 hover:bg-white/[0.04] hover:shadow-[0_0_40px_rgba(201,168,76,0.1)] count-animate"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                {/* Gold icon */}
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {feature.icon}
                </div>

                {/* Counter with suffix */}
                <div className="mb-2">
                  <p className="text-5xl sm:text-6xl font-heading font-bold text-luxury-gold shimmer-heading">
                    {count}{feature.suffix}
                  </p>
                  <p className="text-xs uppercase tracking-[0.15em] text-luxury-cream/60 mt-3 font-medium">{feature.label}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-luxury-cream/50 mt-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-8 h-[1px] w-12 mx-auto bg-luxury-gold/30 group-hover:w-full group-hover:bg-luxury-gold/50 transition-all duration-500" />

                {/* Corner decorations */}
                <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-luxury-gold/20 rounded-tr-sm" />
                <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-luxury-gold/20 rounded-tl-sm" />
                <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-luxury-gold/20 rounded-br-sm" />
                <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-luxury-gold/20 rounded-bl-sm" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}