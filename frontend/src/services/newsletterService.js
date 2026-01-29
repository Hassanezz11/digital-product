import api from './api';

export const newsletterService = {
  // Public: Subscribe to newsletter
  async subscribe(email) {
    const response = await api.post('/newsletter/subscribe', { email });
    return response.data;
  },

  // Admin: Get all subscribers
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/newsletter', { params });
    return response.data;
  },

  // Admin: Toggle subscriber status
  async toggleActive(id) {
    const response = await api.post(`/admin/newsletter/${id}/toggle-active`);
    return response.data;
  },

  // Admin: Delete subscriber
  async delete(id) {
    const response = await api.delete(`/admin/newsletter/${id}`);
    return response.data;
  },

  // Admin: Export subscribers
  async export(activeOnly = true) {
    const response = await api.get('/admin/newsletter/export', { params: { active_only: activeOnly } });
    return response.data;
  },
};
