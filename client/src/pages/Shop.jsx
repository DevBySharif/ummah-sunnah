import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import SEOMeta from '../components/common/SEOMeta';
import useProducts from '../hooks/useProducts';
import { useState } from 'react';
import { useCartStore } from '../store/cartStore';

export default function Shop() {
  const { products, loading } = useProducts();
  const addItem = useCartStore((state) => state.addItem);
  const [category, setCategory] = useState('');
  const filtered = category ? products.filter((product) => product.category === category) : products;

  return (
    <main className="px-6 py-16 sm:px-12">
      <SEOMeta
        title="Shop | Ummah Sunnah"
        description="Browse our curated collection of Islamic products, from prayer essentials to gifts and home decor."
      />
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Shop</p>
            <h1 className="text-4xl font-display font-semibold text-primary">Explore our collection</h1>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <ProductFilter category={category} onCategoryChange={setCategory} />
          {loading ? <p>Loading products...</p> : <ProductGrid products={filtered} onAddToCart={addItem} />}
        </div>
      </div>
    </main>
  );
}
