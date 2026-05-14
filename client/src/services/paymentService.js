import api from './api';

const paymentService = {
  initiateSslCommerzPayment: async (orderId) => {
    const response = await api.post('/payments/sslcommerz', { orderId });
    return response.data?.data;
  },
};

export default paymentService;
