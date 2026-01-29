import api from './api';

export const bannerService = {
  // Get active banners (public)
  async getActive() {
    const response = await api.get('/banners');
    return response.data;
  },

  // Admin: Get all banners
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/banners', { params });
    return response.data;
  },

  // Admin: Get single banner
  async get(id) {
    const response = await api.get(`/admin/banners/${id}`);
    return response.data;
  },

  // Admin: Create banner
  async create(data) {
    const response = await api.post('/admin/banners', data);
    return response.data;
  },

  // Admin: Update banner
  async update(id, data) {
    const response = await api.put(`/admin/banners/${id}`, data);
    return response.data;
  },

  // Admin: Delete banner
  async delete(id) {
    const response = await api.delete(`/admin/banners/${id}`);
    return response.data;
  },

  // Admin: Upload banner image
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/admin/banners/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Admin: Reorder banners
  async reorder(banners) {
    const response = await api.post('/admin/banners/reorder', { banners });
    return response.data;
  },

  // Admin: Toggle active status
  async toggleActive(id) {
    const response = await api.post(`/admin/banners/${id}/toggle-active`);
    return response.data;
  },
};
