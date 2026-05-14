import api from './api';

const reviewService = {
  getReviews: async (productId) => {
    const response = await api.get(`/products/${productId}/reviews`);
    return response.data?.data || [];
  },
  submitReview: async (productId, review) => {
    const response = await api.post(`/products/${productId}/reviews`, review);
    return response.data?.data;
  },
  getAllReviews: async () => {
    const response = await api.get('/reviews/admin/all');
    return response.data?.data || [];
  },
};

export default reviewService;
