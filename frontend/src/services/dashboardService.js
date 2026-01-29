import api from './api';

export const dashboardService = {
  // Get dashboard overview stats
  getOverview: async () => {
    const response = await api.get('/dashboard/overview');
    return response.data;
  },

  // Get user's purchased products (My Library)
  getMyProducts: async (params = {}) => {
    const response = await api.get('/dashboard/my-products', { params });
    return response.data;
  },

  // Get product download links (for owned products)
  getDownloadLinks: async (productId) => {
    const response = await api.get(`/dashboard/products/${productId}/download`);
    return response.data;
  },

  // Check if user has access to a product
  checkAccess: async (productId) => {
    const response = await api.get(`/dashboard/products/${productId}/access`);
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/dashboard/profile');
    return response.data;
  },

  // Update user profile
  updateProfile: async (data) => {
    const response = await api.put('/dashboard/profile', data);
    return response.data;
  },

  // Update user avatar
  updateAvatar: async (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    const response = await api.post('/dashboard/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Change password
  changePassword: async (currentPassword, newPassword, newPasswordConfirmation) => {
    const response = await api.put('/dashboard/profile/password', {
      current_password: currentPassword,
      new_password: newPassword,
      new_password_confirmation: newPasswordConfirmation,
    });
    return response.data;
  },

  // Get notification preferences
  getNotificationPreferences: async () => {
    const response = await api.get('/dashboard/notifications');
    return response.data;
  },

  // Update notification preferences
  updateNotificationPreferences: async (preferences) => {
    const response = await api.put('/dashboard/notifications', preferences);
    return response.data;
  },

  // Delete account
  deleteAccount: async (password) => {
    const response = await api.delete('/dashboard/account', {
      data: { password },
    });
    return response.data;
  },
};
