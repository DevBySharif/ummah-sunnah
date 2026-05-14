export default function WhyUs() {
  return (
    <section className="px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-secondary">Why Ummah Sunnah</p>
        <h2 className="mt-3 text-3xl font-display font-semibold text-primary">Trust, quality, and sunnah values in every order.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {['Curated Attar', 'Secure Checkout', 'Sunnah Packaging'].map((item) => (
            <div key={item} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <h3 className="font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-zinc-600">A premium experience shaped for the devout shopper.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
