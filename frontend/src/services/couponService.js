import api from './api';

export const couponService = {
  // Validate coupon (user)
  async validate(code, cartTotal, productIds = []) {
    const response = await api.post('/coupons/validate', {
      code,
      cart_total: cartTotal,
      product_ids: productIds,
    });
    return response.data;
  },

  // Admin: Get all coupons
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/coupons', { params });
    return response.data;
  },

  // Admin: Get single coupon
  async get(id) {
    const response = await api.get(`/admin/coupons/${id}`);
    return response.data;
  },

  // Admin: Create coupon
  async create(data) {
    const response = await api.post('/admin/coupons', data);
    return response.data;
  },

  // Admin: Update coupon
  async update(id, data) {
    const response = await api.put(`/admin/coupons/${id}`, data);
    return response.data;
  },

  // Admin: Delete coupon
  async delete(id) {
    const response = await api.delete(`/admin/coupons/${id}`);
    return response.data;
  },

  // Admin: Toggle active status
  async toggleActive(id) {
    const response = await api.post(`/admin/coupons/${id}/toggle-active`);
    return response.data;
  },

  // Admin: Get statistics
  async getStatistics() {
    const response = await api.get('/admin/coupons/statistics');
    return response.data;
  },
};
