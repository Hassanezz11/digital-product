import api from './api';

export const orderService = {
  // Get user's orders
  async getAll(params = {}) {
    const response = await api.get('/orders', { params });
    return response.data;
  },

  // Get single order
  async getByOrderNumber(orderNumber) {
    const response = await api.get(`/orders/${orderNumber}`);
    return response.data;
  },

  // Create order from cart
  async create(data) {
    const response = await api.post('/orders', data);
    return response.data;
  },

  // Process payment
  async processPayment(orderNumber, paymentId) {
    const response = await api.post(`/orders/${orderNumber}/pay`, { payment_id: paymentId });
    return response.data;
  },

  // Cancel order
  async cancel(orderNumber) {
    const response = await api.post(`/orders/${orderNumber}/cancel`);
    return response.data;
  },

  // Admin: Get all orders
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/orders', { params });
    return response.data;
  },

  // Admin: Get order details
  async adminGetByOrderNumber(orderNumber) {
    const response = await api.get(`/admin/orders/${orderNumber}`);
    return response.data;
  },

  // Admin: Update order status
  async updateStatus(orderNumber, status) {
    const response = await api.put(`/admin/orders/${orderNumber}/status`, { status });
    return response.data;
  },

  // Admin: Get order statistics
  async getStatistics(params = {}) {
    const response = await api.get('/admin/orders/statistics', { params });
    return response.data;
  },
};
