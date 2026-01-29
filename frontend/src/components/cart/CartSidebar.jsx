import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cartService } from '../../services/cartService';
import { useAuth } from '../../contexts/AuthContext';
import {
  ShoppingCart,
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Loader2,
  Package
} from 'lucide-react';
import { Button } from '../ui/button';

const CartSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      fetchCart();
    }
  }, [isOpen, isAuthenticated]);

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const response = await cartService.get();
      setCart(response.cart);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (itemId) => {
    setUpdating(true);
    try {
      const response = await cartService.removeItem(itemId);
      setCart(response.cart);
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your cart?')) return;
    setUpdating(true);
    try {
      await cartService.clear();
      setCart({ cart_items: [] });
    } catch (error) {
      console.error('Error clearing cart:', error);
    } finally {
      setUpdating(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(price);
  };

  const cartItems = cart?.cart_items || [];
  const isEmpty = cartItems.length === 0;
  const subtotal = cartItems.reduce((total, item) => {
    const price = item.product?.is_free ? 0 : item.product?.price || 0;
    return total + price * item.quantity;
  }, 0);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-gray-900">
              Shopping Cart ({cartItems.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {!isAuthenticated ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign in to view cart</h3>
              <p className="text-gray-500 mb-6">Please log in to add items to your cart.</p>
              <Link to="/login" onClick={onClose}>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                  Sign In
                </Button>
              </Link>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
            </div>
          ) : isEmpty ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-6">Start exploring our collection!</p>
              <Link to="/products" onClick={onClose}>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                  Browse Products
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {/* Clear cart button */}
              <div className="flex justify-end">
                <button
                  onClick={handleClearCart}
                  disabled={updating}
                  className="text-sm text-red-500 hover:text-red-600 flex items-center space-x-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Cart</span>
                </button>
              </div>

              {/* Items */}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-3 bg-gray-50 rounded-xl p-3"
                >
                  <Link
                    to={`/products/${item.product?.slug}`}
                    onClick={onClose}
                    className="flex-shrink-0"
                  >
                    <img
                      src={item.product?.thumbnail_url || item.product?.images?.[0]?.image_url || '/placeholder.png'}
                      alt={item.product?.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.product?.slug}`}
                      onClick={onClose}
                      className="text-sm font-semibold text-gray-900 hover:text-orange-500 line-clamp-1"
                    >
                      {item.product?.title}
                    </Link>
                    <div className="flex items-center space-x-1 mt-0.5">
                      <Package className="w-3 h-3 text-orange-500" />
                      <span className="text-xs text-gray-500">
                        {item.product?.product_type?.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="mt-1">
                      {item.product?.is_free ? (
                        <span className="text-sm font-bold text-green-600">Free</span>
                      ) : (
                        <span className="text-sm font-bold text-gray-900">
                          {formatPrice(item.product?.price)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    disabled={updating}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with total and checkout */}
        {isAuthenticated && !loading && !isEmpty && (
          <div className="border-t border-gray-100 p-4 space-y-3">
            <div className="flex justify-between text-lg font-semibold text-gray-900">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Button
              onClick={handleCheckout}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 text-base font-semibold"
            >
              Proceed to Checkout
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Link
              to="/products"
              onClick={onClose}
              className="block text-center text-sm text-orange-500 hover:text-orange-600 font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
