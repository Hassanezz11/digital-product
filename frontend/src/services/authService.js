import api from './api';

export const authService = {
  async register(userData) {
    const response = await api.post('/register', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async login(credentials) {
    const response = await api.post('/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async logout() {
    try {
      await api.post('/logout');
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  async getCurrentUser() {
    const response = await api.get('/me');
    const user = response.data.user;
    // Update stored user
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  },

  getStoredUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getToken() {
    return localStorage.getItem('token');
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  // Password reset
  async forgotPassword(email) {
    const response = await api.post('/forgot-password', { email });
    return response.data;
  },

  async resetPassword(data) {
    const response = await api.post('/reset-password', data);
    return response.data;
  },

  // Email verification
  async sendVerificationEmail() {
    const response = await api.post('/email/verification-notification');
    return response.data;
  },

  async verifyEmail(id, hash) {
    const response = await api.get(`/email/verify/${id}/${hash}`);
    return response.data;
  },

  // Profile management
  async updateProfile(data) {
    const response = await api.put('/profile', data);
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async updateAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);
    const response = await api.post('/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  async changePassword(data) {
    const response = await api.put('/profile/password', data);
    return response.data;
  },

  async deleteAccount(password) {
    const response = await api.delete('/profile', { data: { password } });
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return response.data;
  },

  // Social auth
  async getSocialAuthUrl(provider) {
    const response = await api.get(`/auth/${provider}/redirect`);
    return response.data.url;
  },

  async socialLogin(provider, accessToken) {
    const response = await api.post(`/auth/${provider}/token`, { access_token: accessToken });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
};
