import api from './api';

export const cartService = {
  // Get cart
  async get() {
    const response = await api.get('/cart');
    return response.data;
  },

  // Get cart item count
  async getCount() {
    const response = await api.get('/cart/count');
    return response.data;
  },

  // Add item to cart
  async addItem(productId, quantity = 1) {
    const response = await api.post('/cart/items', { product_id: productId, quantity });
    return response.data;
  },

  // Update cart item quantity
  async updateItem(itemId, quantity) {
    const response = await api.put(`/cart/items/${itemId}`, { quantity });
    return response.data;
  },

  // Remove item from cart
  async removeItem(itemId) {
    const response = await api.delete(`/cart/items/${itemId}`);
    return response.data;
  },

  // Clear cart
  async clear() {
    const response = await api.delete('/cart');
    return response.data;
  },

  // Apply coupon
  async applyCoupon(couponCode) {
    const response = await api.post('/cart/coupon', { coupon_code: couponCode });
    return response.data;
  },

  // Remove coupon
  async removeCoupon() {
    const response = await api.delete('/cart/coupon');
    return response.data;
  },
};
