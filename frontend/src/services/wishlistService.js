import api from './api';

export const wishlistService = {
  // Get user's wishlist
  getAll: async () => {
    const response = await api.get('/wishlist');
    return response.data;
  },

  // Get wishlist count
  getCount: async () => {
    const response = await api.get('/wishlist/count');
    return response.data;
  },

  // Add product to wishlist
  add: async (productId) => {
    const response = await api.post('/wishlist', { product_id: productId });
    return response.data;
  },

  // Toggle wishlist (add/remove)
  toggle: async (productId) => {
    const response = await api.post('/wishlist/toggle', { product_id: productId });
    return response.data;
  },

  // Check if product is in wishlist
  check: async (productId) => {
    const response = await api.get(`/wishlist/check/${productId}`);
    return response.data;
  },

  // Remove product from wishlist
  remove: async (productId) => {
    const response = await api.delete(`/wishlist/${productId}`);
    return response.data;
  },

  // Move item from wishlist to cart
  moveToCart: async (productId) => {
    const response = await api.post('/wishlist/move-to-cart', { product_id: productId });
    return response.data;
  },

  // Clear entire wishlist
  clear: async () => {
    const response = await api.delete('/wishlist');
    return response.data;
  },
};
