import api from './api';

export const contactService = {
  // Get user's contact messages
  async getAll(params = {}) {
    const response = await api.get('/contact', { params });
    return response.data;
  },

  // Get single message
  async getById(id) {
    const response = await api.get(`/contact/${id}`);
    return response.data;
  },

  // Send contact message
  async send(data) {
    const response = await api.post('/contact', data);
    return response.data;
  },

  // Admin: Get all messages
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/contact-messages', { params });
    return response.data;
  },

  // Admin: Get message details
  async adminGetById(id) {
    const response = await api.get(`/admin/contact-messages/${id}`);
    return response.data;
  },

  // Admin: Reply to message
  async reply(id, adminReply) {
    const response = await api.post(`/admin/contact-messages/${id}/reply`, { admin_reply: adminReply });
    return response.data;
  },

  // Admin: Update message status
  async updateStatus(id, status) {
    const response = await api.put(`/admin/contact-messages/${id}/status`, { status });
    return response.data;
  },

  // Admin: Delete message
  async delete(id) {
    const response = await api.delete(`/admin/contact-messages/${id}`);
    return response.data;
  },

  // Admin: Get statistics
  async getStatistics() {
    const response = await api.get('/admin/contact-messages/statistics');
    return response.data;
  },
};
