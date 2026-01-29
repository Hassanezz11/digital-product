import api from './api';

export const userService = {
  // Admin: Get all users
  async getAll(params = {}) {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  // Admin: Get single user
  async getById(id) {
    const response = await api.get(`/admin/users/${id}`);
    return response.data;
  },

  // Admin: Create user
  async create(data) {
    const response = await api.post('/admin/users', data);
    return response.data;
  },

  // Admin: Update user
  async update(id, data) {
    const response = await api.put(`/admin/users/${id}`, data);
    return response.data;
  },

  // Admin: Delete user
  async delete(id) {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Admin: Grant product access
  async grantAccess(userId, productId, accessType = 'gift', expiresAt = null) {
    const response = await api.post(`/admin/users/${userId}/grant-access`, {
      product_id: productId,
      access_type: accessType,
      expires_at: expiresAt,
    });
    return response.data;
  },

  // Admin: Revoke product access
  async revokeAccess(userId, productId) {
    const response = await api.delete(`/admin/users/${userId}/revoke-access/${productId}`);
    return response.data;
  },

  // Admin: Get user statistics
  async getStatistics() {
    const response = await api.get('/admin/users/statistics');
    return response.data;
  },
};
