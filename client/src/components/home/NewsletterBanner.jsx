import { useState } from 'react';
import newsletterService from '../../services/newsletterService';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = async () => {
    setMessage('');
    setStatus('');

    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    try {
      await newsletterService.subscribe(email.trim());
      setStatus('success');
      setMessage('You are now subscribed to our newsletter.');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err?.response?.data?.message || err.message || 'Subscription failed.');
    }
  };

  return (
    <section className="rounded-[2rem] border border-black/10 bg-primary px-6 py-14 text-white sm:px-12">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-display font-semibold">Stay connected to the sunnah lifestyle.</h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm text-white/80">Receive exclusive product drops, dua reminders, and spiritual guides.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            className="rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 outline-none"
          />
          <button
            type="button"
            onClick={handleSubscribe}
            className="rounded-3xl border border-white/20 bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white/90"
          >
            Subscribe
          </button>
        </div>
        {message && (
          <p className={`mt-4 text-sm ${status === 'success' ? 'text-emerald-200' : 'text-red-200'}`}>
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
