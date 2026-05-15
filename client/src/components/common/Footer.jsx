import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Shop: [
      { label: 'All Products', href: '/shop' },
      { label: 'New Arrivals', href: '/shop?filter=new' },
      { label: 'Best Sellers', href: '/shop?filter=popular' },
      { label: 'Attar Collection', href: '/shop?category=Attar' },
    ],
    Company: [
      { label: 'About Us', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Return Policy', href: '#' },
      { label: 'Shipping Info', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
    { name: 'Instagram', href: '#', icon: 'M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 011.153 1.772c.247.637.415 1.363.465 2.428.048 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772 4.915 4.915 0 01-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.048-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm6.531-3.715a1.5 1.5 0 11-3.001 0 1.5 1.5 0 013.001 0z' },
    { name: 'Twitter', href: '#', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
  ];

  return (
    <footer className="relative bg-luxury-dark text-luxury-cream border-t border-luxury-gold/10 overflow-hidden">
      {/* Islamic geometric pattern border */}
      <div
        className="h-1 bg-repeat-x"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            #C9A84C 0px,
            #C9A84C 8px,
            transparent 8px,
            transparent 24px
          )`,
        }}
      />

      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/3 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-gold/3 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-7xl">
          {/* Top section - Logo, tagline, and newsletter */}
          <div className="grid gap-12 lg:grid-cols-5 mb-12 pb-12 border-b border-luxury-gold/10">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-heading font-semibold text-luxury-gold mb-4 tracking-wider">
                UMMAH SUNNAH
              </h2>
              <p className="text-luxury-cream/60 leading-relaxed mb-6">
                Premium Islamic attars and luxury lifestyle essentials for the devout. Experience the art of timeless fragrance and sunnah-centered living.
              </p>

              {/* Newsletter signup */}
              <div className="mb-6">
                <p className="text-sm text-luxury-cream/80 mb-3 font-medium">Subscribe to our newsletter</p>
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="input-luxury flex-1 text-sm"
                  />
                  <button
                    type="submit"
                    className={`newsletter-btn px-5 py-2.5 rounded-lg text-luxury-dark font-semibold text-sm transition-all duration-300 ${
                      subscribed ? 'bg-green-500' : ''
                    }`}
                  >
                    {subscribed ? 'Subscribed!' : 'Join'}
                  </button>
                </form>
              </div>

              {/* Social links */}
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="social-hover w-10 h-10 rounded-lg border border-luxury-gold/20 flex items-center justify-center text-luxury-cream/60 hover:text-luxury-gold"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Footer links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-xs uppercase tracking-[0.15em] font-semibold text-luxury-gold mb-5">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        href={link.href.startsWith('http') || link.href.startsWith('mailto') ? link.href : undefined}
                        className="text-luxury-cream/50 hover:text-luxury-gold transition-colors duration-300 text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom section - Copyright and info */}
          <div className="grid gap-6 md:grid-cols-3 text-center md:text-left">
            <div>
              <p className="text-xs uppercase tracking-widest text-luxury-gold/40 font-semibold mb-2">Heritage</p>
              <p className="text-sm text-luxury-cream/40">
                Spreading Islamic luxury and sunnah values since 2024.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-luxury-gold/40 font-semibold mb-2">Quality Promise</p>
              <p className="text-sm text-luxury-cream/40">
                100% authentic products with certified sourcing and ethical practices.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-luxury-gold/40 font-semibold mb-2">Contact</p>
              <p className="text-sm text-luxury-cream/40">
                support@ummah-sunnah.com
              </p>
            </div>
          </div>

          {/* Final line */}
          <div className="mt-12 pt-8 border-t border-luxury-gold/10 text-center">
            <p className="text-xs text-luxury-cream/30">
              © {currentYear} Ummah Sunnah. All rights reserved. Made with ♥ for the Ummah
            </p>
          </div>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full text-luxury-gold">
          <path d="M0 0 L100 0 L100 20 Q80 40 60 20 Q40 0 0 0 Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-5 rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full text-luxury-gold">
          <path d="M0 0 L100 0 L100 20 Q80 40 60 20 Q40 0 0 0 Z" fill="currentColor" />
        </svg>
      </div>
    </footer>
  );
}