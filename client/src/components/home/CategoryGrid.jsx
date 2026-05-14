import { CATEGORIES } from '../../utils/constants';

export default function CategoryGrid() {
  return (
    <section className="bg-darkSurface text-white px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-3xl font-display font-semibold">Shop by category</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <div key={category} className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
              <h3 className="text-xl font-semibold">{category}</h3>
              <p className="mt-3 text-sm text-white/80">Handpicked products rooted in sunnah.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
