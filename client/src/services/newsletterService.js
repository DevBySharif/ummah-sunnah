import api from './api';

const newsletterService = {
  subscribe: async (email) => {
    const response = await api.post('/newsletter', { email });
    return response.data;
  },
};

export default newsletterService;
