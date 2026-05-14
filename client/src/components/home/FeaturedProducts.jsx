import ProductGrid from '../product/ProductGrid';

export default function FeaturedProducts({ products, onAddToCart }) {
  return (
    <section className="space-y-6 px-6 py-16 sm:px-12">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Featured</p>
          <h2 className="text-3xl font-display font-semibold text-primary">Popular Sunnah products</h2>
        </div>
      </div>
      <ProductGrid products={products} onAddToCart={onAddToCart} />
    </section>
  );
}
