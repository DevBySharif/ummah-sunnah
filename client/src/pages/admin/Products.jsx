import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import productService from '../../services/productService';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getProducts();
        setProducts(response);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-6">
          <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-display font-semibold text-primary">Products</h1>
            <p className="mt-2 text-zinc-600">Manage your product listings here.</p>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <p className="text-zinc-600">Loading products...</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <table className="min-w-full divide-y divide-zinc-200">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Category</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Price</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {products.map((product) => (
                    <tr key={product._id || product.id}>
                      <td className="px-6 py-4 text-sm text-zinc-900">{product.name}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{product.category}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-zinc-900">BDT {product.price.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{product.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
