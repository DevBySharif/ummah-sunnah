import { CATEGORIES } from '../../utils/constants';

export default function ProductFilter({ category, onCategoryChange }) {
  return (
    <aside className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Filter</h2>
      <div className="space-y-2">
        {CATEGORIES.map((item) => (
          <button key={item} onClick={() => onCategoryChange(item)} className="block w-full rounded-2xl border px-4 py-3 text-left text-sm text-text hover:bg-secondary/10">
            {item}
          </button>
        ))}
      </div>
    </aside>
  );
}
