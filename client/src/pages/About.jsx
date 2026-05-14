import SEOMeta from '../components/common/SEOMeta';

export default function About() {
  return (
    <main className="px-6 py-16 sm:px-12">
      <SEOMeta
        title="About Ummah Sunnah"
        description="Learn about Ummah Sunnah's mission to bring authentic Islamic lifestyle products to dedicated customers."
      />
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-4xl font-display font-semibold text-primary">About Ummah Sunnah</h1>
        <p className="text-zinc-700 leading-8">Ummah Sunnah is a premium Islamic marketplace dedicated to spreading sunnah-aligned lifestyle products, crafted for devout Muslims seeking authenticity, quality, and spiritual elegance.</p>
      </div>
    </main>
  );
}
