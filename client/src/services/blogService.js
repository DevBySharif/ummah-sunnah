import api from './api';

const blogService = {
  getPosts: async () => {
    const response = await api.get('/blogs');
    return response.data?.data || [];
  },
  getAdminPosts: async () => {
    const response = await api.get('/blogs/admin/all');
    return response.data?.data || [];
  },
  getPostBySlug: async (slug) => {
    const response = await api.get(`/blogs/${slug}`);
    return response.data?.data || null;
  },
  createPost: async (post) => {
    const response = await api.post('/blogs', post);
    return response.data?.data;
  },
  updatePost: async (id, updates) => {
    const response = await api.patch(`/blogs/${id}`, updates);
    return response.data?.data;
  },
  deletePost: async (id) => {
    const response = await api.delete(`/blogs/${id}`);
    return response.data;
  },
};

export default blogService;
