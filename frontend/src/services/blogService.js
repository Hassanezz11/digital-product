import api from './api';

export const blogService = {
  // Public: Get all published posts
  async getAll(params = {}) {
    const response = await api.get('/blog', { params });
    return response.data;
  },

  // Public: Get single post by slug
  async getBySlug(slug) {
    const response = await api.get(`/blog/${slug}`);
    return response.data;
  },

  // Public: Get categories
  async getCategories() {
    const response = await api.get('/blog/categories');
    return response.data;
  },

  // Admin: Get all posts
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/blog', { params });
    return response.data;
  },

  // Admin: Get single post
  async adminGet(id) {
    const response = await api.get(`/admin/blog/${id}`);
    return response.data;
  },

  // Admin: Create post
  async create(data) {
    const response = await api.post('/admin/blog', data);
    return response.data;
  },

  // Admin: Update post
  async update(id, data) {
    const response = await api.put(`/admin/blog/${id}`, data);
    return response.data;
  },

  // Admin: Delete post
  async delete(id) {
    const response = await api.delete(`/admin/blog/${id}`);
    return response.data;
  },

  // Admin: Upload image
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/admin/blog/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
