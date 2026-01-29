import api from './api';

export const settingsService = {
  // Get public settings
  async getAll() {
    const response = await api.get('/settings');
    return response.data;
  },

  // Get about page content
  async getAbout() {
    const response = await api.get('/settings/about');
    return response.data;
  },

  // Get settings by group
  async getByGroup(group) {
    const response = await api.get(`/settings/group/${group}`);
    return response.data;
  },

  // Admin: Get all settings (grouped)
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/settings', { params });
    return response.data;
  },

  // Admin: Get single setting
  async get(key) {
    const response = await api.get(`/admin/settings/${key}`);
    return response.data;
  },

  // Admin: Create or update setting
  async save(data) {
    const response = await api.post('/admin/settings', data);
    return response.data;
  },

  // Admin: Bulk update settings
  async bulkUpdate(settings) {
    const response = await api.put('/admin/settings/bulk', { settings });
    return response.data;
  },

  // Admin: Delete setting
  async delete(key) {
    const response = await api.delete(`/admin/settings/${key}`);
    return response.data;
  },

  // Admin: Initialize default settings
  async initDefaults() {
    const response = await api.post('/admin/settings/init-defaults');
    return response.data;
  },
};
