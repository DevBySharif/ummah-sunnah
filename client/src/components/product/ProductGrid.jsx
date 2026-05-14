import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id || product._id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
