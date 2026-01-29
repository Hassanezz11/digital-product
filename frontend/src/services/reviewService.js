import api from './api';

export const reviewService = {
  // Get reviews for a product (public)
  async getByProduct(productSlug, params = {}) {
    const response = await api.get(`/products/${productSlug}/reviews`, { params });
    return response.data;
  },

  // Create a review
  async create(productSlug, data) {
    const response = await api.post(`/products/${productSlug}/reviews`, data);
    return response.data;
  },

  // Check if user can review
  async canReview(productSlug) {
    const response = await api.get(`/products/${productSlug}/can-review`);
    return response.data;
  },

  // Update review
  async update(reviewId, data) {
    const response = await api.put(`/reviews/${reviewId}`, data);
    return response.data;
  },

  // Delete review
  async delete(reviewId) {
    const response = await api.delete(`/reviews/${reviewId}`);
    return response.data;
  },

  // Admin: Get all reviews
  async adminGetAll(params = {}) {
    const response = await api.get('/admin/reviews', { params });
    return response.data;
  },

  // Admin: Approve/reject review
  async updateApproval(reviewId, isApproved) {
    const response = await api.put(`/admin/reviews/${reviewId}/approval`, { is_approved: isApproved });
    return response.data;
  },

  // Admin: Delete review
  async adminDelete(reviewId) {
    const response = await api.delete(`/admin/reviews/${reviewId}`);
    return response.data;
  },
};
