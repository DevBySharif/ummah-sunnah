import api from './api';

const productService = {
  getProducts: async () => {
    const response = await api.get('/products');
    return response.data?.data || [];
  },
  createProduct: async (product) => {
    const response = await api.post('/products', product);
    return response.data?.data;
  },
  getProductBySlug: async (slug) => {
    const response = await api.get(`/products/${slug}`);
    return response.data?.data || null;
  },
};

export default productService;
