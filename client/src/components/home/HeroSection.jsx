import Button from '../common/Button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(201,168,76,0.2),transparent_35%)] px-6 py-20 text-center text-primary sm:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 uppercase tracking-[0.3em] text-sm text-secondary">Spreading Sunnah</p>
        <h1 className="mb-6 text-5xl font-display font-semibold leading-tight">Premium Islamic attar and lifestyle essentials for a sunnah-centered home.</h1>
        <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-zinc-700">Curated products for devout Muslims seeking authenticity, quality, and spiritual elegance.</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button variant="primary">Shop Collection</Button>
          <Button variant="ghost">Discover More</Button>
        </div>
      </div>
    </section>
  );
}
