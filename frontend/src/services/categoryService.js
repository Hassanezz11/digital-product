import api from './api';

export const categoryService = {
  // Get all categories (public)
  async getAll(params = {}) {
    const response = await api.get('/categories', { params });
    return response.data;
  },

  // Get single category by slug (public)
  async getBySlug(slug) {
    const response = await api.get(`/categories/${slug}`);
    return response.data;
  },

  // Admin: Create category
  async create(data) {
    const response = await api.post('/admin/categories', data);
    return response.data;
  },

  // Admin: Update category
  async update(id, data) {
    const response = await api.put(`/admin/categories/${id}`, data);
    return response.data;
  },

  // Admin: Delete category
  async delete(id) {
    const response = await api.delete(`/admin/categories/${id}`);
    return response.data;
  },

  // Admin: Reorder categories
  async reorder(categories) {
    const response = await api.post('/admin/categories/reorder', { categories });
    return response.data;
  },
};
