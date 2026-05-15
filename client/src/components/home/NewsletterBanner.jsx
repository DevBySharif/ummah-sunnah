import { useState } from 'react';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setMessage('');
    setStatus('');

    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setStatus('success');
      setMessage('Thank you for subscribing! Welcome to the Ummah Sunnah family.');
      setEmail('');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="relative mx-6 mb-16 sm:mx-12 rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm px-6 sm:px-12 py-16 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-luxury-gold/5 rounded-full blur-[60px] -z-10" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-luxury-gold/5 rounded-full blur-[60px] -z-10" />

      {/* Islamic pattern overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-10" />

      <div className="mx-auto max-w-3xl text-center relative z-10">
        {/* Decorative element */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-luxury-gold/30" />
            <svg className="w-5 h-5 text-luxury-gold/40" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
            </svg>
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-luxury-gold/30" />
          </div>
        </div>

        <p className="text-xs uppercase tracking-[0.2em] text-luxury-gold/70 font-semibold mb-3">Newsletter</p>

        <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-luxury-cream mb-4">
          Stay Connected to Luxury
        </h2>

        <p className="text-luxury-cream/60 max-w-xl mx-auto mb-10">
          Receive exclusive product releases, fragrance guides, and Islamic lifestyle inspiration delivered to your inbox.
        </p>

        {/* Subscription form */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubscribe()}
            type="email"
            placeholder="Enter your email address"
            disabled={isLoading}
            className="input-luxury w-full flex-1 text-sm"
          />
          <button
            type="button"
            onClick={handleSubscribe}
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-luxury-gold text-luxury-dark font-semibold hover:bg-luxury-cream transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,168,76,0.3)] disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isLoading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </div>

        {/* Status message */}
        {message && (
          <p className={`mt-6 text-sm font-medium ${
            status === 'success'
              ? 'text-emerald-400'
              : 'text-red-400'
          }`}>
            {message}
          </p>
        )}

        {/* Privacy note */}
        <p className="mt-4 text-xs text-luxury-cream/40">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}