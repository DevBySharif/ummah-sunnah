import api from './api';

const uploadService = {
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/uploads', formData);

    return response.data?.data || null;
  },
};

export default uploadService;
