import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import productService from '../../services/productService';

const CATEGORIES = ['Attar', 'Miswak', 'Hijab', 'Abaya', 'Books', 'Sunnah Essentials'];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    banglaName: '',
    price: '',
    discountPrice: '',
    category: 'Attar',
    description: '',
    stock: '',
    images: [''],
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getProducts();
        setProducts(response);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  const addImageField = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ''] }));
  };

  const removeImageField = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      banglaName: '',
      price: '',
      discountPrice: '',
      category: 'Attar',
      description: '',
      stock: '',
      images: [''],
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        banglaName: formData.banglaName,
        price: parseFloat(formData.price),
        discountPrice: formData.discountPrice ? parseFloat(formData.discountPrice) : null,
        category: formData.category,
        description: formData.description,
        stock: parseInt(formData.stock) || 0,
        images: formData.images.filter((img) => img.trim() !== ''),
      };

      await productService.createProduct(payload);

      setSuccess('Product created successfully!');
      resetForm();
      setShowForm(false);

      const response = await productService.getProducts();
      setProducts(response);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to create product');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-luxury-dark px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />

        <div className="space-y-6">
          {/* Header */}
          <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-heading font-semibold text-luxury-cream">Products</h1>
                <p className="mt-2 text-luxury-cream/60">Manage your product listings here.</p>
              </div>
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  resetForm();
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-luxury-gold px-5 py-2.5 text-sm font-semibold text-luxury-dark transition hover:bg-luxury-cream"
              >
                {showForm ? 'Cancel' : 'Add Product'}
              </button>
            </div>
          </div>

          {/* Product Form */}
          {showForm && (
            <div className="rounded-2xl border border-luxury-gold/20 bg-white/[0.02] backdrop-blur-sm p-8">
              <h2 className="text-2xl font-heading font-semibold text-luxury-cream mb-6">Add New Product</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Product Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-luxury w-full"
                      placeholder="e.g. Royal Oud Attar"
                    />
                  </div>

                  {/* Bengali Name */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Bengali Name</label>
                    <input
                      type="text"
                      name="banglaName"
                      value={formData.banglaName}
                      onChange={handleInputChange}
                      className="input-luxury w-full"
                      placeholder="রয়্যাল ওউদ আতার"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {/* Price */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Price (BDT) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="input-luxury w-full"
                      placeholder="0.00"
                    />
                  </div>

                  {/* Discount Price */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Discount Price</label>
                    <input
                      type="number"
                      name="discountPrice"
                      value={formData.discountPrice}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      className="input-luxury w-full"
                      placeholder="0.00"
                    />
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Stock *</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                      min="0"
                      className="input-luxury w-full"
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="input-luxury w-full"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="input-luxury w-full"
                    placeholder="Describe the product..."
                  />
                </div>

                {/* Images */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-luxury-cream/80">Image URLs</label>
                  <div className="space-y-3">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="flex gap-3">
                        <input
                          type="text"
                          value={img}
                          onChange={(e) => handleImageChange(idx, e.target.value)}
                          className="input-luxury flex-1"
                          placeholder="https://..."
                        />
                        {formData.images.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeImageField(idx)}
                            className="inline-flex items-center justify-center rounded-lg border border-red-500/30 px-3 py-2 text-red-400 hover:bg-red-500/10"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addImageField}
                      className="inline-flex items-center gap-2 rounded-lg border border-luxury-gold/30 px-4 py-2 text-sm text-luxury-gold hover:bg-luxury-gold/10"
                    >
                      + Add Image
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-luxury-cream/40">
                    Tip: Upload images to Cloudinary and paste the URL above
                  </p>
                </div>

                {/* Messages */}
                {error && (
                  <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                    {success}
                  </div>
                )}

                {/* Submit */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-lg bg-luxury-gold px-8 py-3 text-sm font-semibold text-luxury-dark transition hover:bg-luxury-cream disabled:opacity-70"
                  >
                    {submitting ? 'Creating...' : 'Create Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      resetForm();
                    }}
                    className="inline-flex items-center justify-center rounded-lg border border-luxury-gold/30 px-8 py-3 text-sm font-semibold text-luxury-cream transition hover:bg-white/5"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products Table */}
          {loading ? (
            <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8 text-center">
              <p className="text-luxury-cream/60">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm p-8 text-center">
              <p className="text-luxury-cream/60">No products found. Add your first product above.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-luxury-gold/10 bg-white/[0.02] backdrop-blur-sm">
              <table className="min-w-full divide-y divide-luxury-gold/10">
                <thead className="bg-luxury-gold/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-luxury-gold/70">Product</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-luxury-gold/70">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-luxury-gold/70">Price</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-luxury-gold/70">Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-luxury-gold/10">
                  {products.map((product) => (
                    <tr key={product._id || product.id} className="hover:bg-luxury-gold/5 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-luxury-cream">{product.name}</p>
                          {product.banglaName && (
                            <p className="text-xs text-luxury-cream/40">{product.banglaName}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-luxury-cream/60">{product.category}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-luxury-gold">
                        BDT {product.price?.toFixed(2)}
                        {product.discountPrice && product.discountPrice < product.price && (
                          <span className="ml-2 text-xs text-luxury-cream/40 line-through">
                            BDT {product.discountPrice.toFixed(2)}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-luxury-cream/60">{product.stock}</td>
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