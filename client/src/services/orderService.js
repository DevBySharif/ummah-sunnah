import api from './api';

const orderService = {
  placeOrder: async (order) => {
    const response = await api.post('/orders', order);
    return response.data?.data;
  },
  getOrders: async () => {
    const response = await api.get('/orders');
    return response.data?.data || [];
  },
  getOrderById: async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data?.data;
  },
};

export default orderService;
