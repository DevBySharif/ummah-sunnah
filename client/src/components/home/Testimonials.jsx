export default function Testimonials() {
  return (
    <section className="bg-surface px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Testimonials</p>
          <h2 className="text-3xl font-display font-semibold text-primary">Loved by the Ummah</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {['Excellent quality and fast delivery.', 'Feels spiritual and premium.', 'Beautiful packaging with sunnah notes.'].map((quote) => (
            <div key={quote} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <p className="leading-7 text-zinc-700">“{quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
