import api from './api';

const authService = {
  login: async (idToken) => {
    const response = await api.post('/auth/login', null, {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });
    return response.data;
  },
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
};

export default authService;
