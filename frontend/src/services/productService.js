import api from './api';

export const productService = {
  // Get all products (public)
  async getAll(params = {}) {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Get single product by slug (public)
  async getBySlug(slug) {
    const response = await api.get(`/products/${slug}`);
    return response.data;
  },

  // Get featured products (public)
  async getFeatured() {
    const response = await api.get('/products/featured');
    return response.data;
  },

  // Get related products (public)
  async getRelated(slug) {
    const response = await api.get(`/products/${slug}/related`);
    return response.data;
  },

  // Admin: Get all products (with more details)
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/products', { params });
    return response.data;
  },

  // Admin: Get single product by ID
  async adminGet(id) {
    const response = await api.get(`/admin/products/${id}`);
    return response.data;
  },

  // Admin: Create product
  async create(data) {
    const response = await api.post('/admin/products', data);
    return response.data;
  },

  // Admin: Update product
  async update(id, data) {
    const response = await api.put(`/admin/products/${id}`, data);
    return response.data;
  },

  // Admin: Delete product
  async delete(id) {
    const response = await api.delete(`/admin/products/${id}`);
    return response.data;
  },

  // Admin: Upload product image
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/admin/products/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
