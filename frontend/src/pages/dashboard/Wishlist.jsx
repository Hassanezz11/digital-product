import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { wishlistService } from '../../services/wishlistService';
import { Button } from '../../components/ui/button';
import {
  Heart,
  ShoppingCart,
  Trash2,
  Star,
  Loader2,
  Package,
  AlertCircle
} from 'lucide-react';

const Wishlist = () => {
  const [wishlists, setWishlists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(null);
  const [movingToCart, setMovingToCart] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistService.getAll();
      setWishlists(response.wishlists || []);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    setRemoving(productId);
    try {
      await wishlistService.remove(productId);
      setWishlists((prev) => prev.filter((item) => item.product_id !== productId));
    } catch (error) {
      console.error('Error removing from wishlist:', error);
    } finally {
      setRemoving(null);
    }
  };

  const handleMoveToCart = async (productId) => {
    setMovingToCart(productId);
    setError('');
    try {
      await wishlistService.moveToCart(productId);
      setWishlists((prev) => prev.filter((item) => item.product_id !== productId));
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add to cart');
    } finally {
      setMovingToCart(null);
    }
  };

  const handleClearWishlist = async () => {
    if (!window.confirm('Are you sure you want to clear your wishlist?')) return;

    setLoading(true);
    try {
      await wishlistService.clear();
      setWishlists([]);
    } catch (error) {
      console.error('Error clearing wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(price);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
            <p className="text-gray-600 mt-1">
              {wishlists.length} {wishlists.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          {wishlists.length > 0 && (
            <Button
              variant="outline"
              onClick={handleClearWishlist}
              className="text-red-500 border-red-200 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Wishlist
            </Button>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {/* Wishlist Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        ) : wishlists.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-6">
              Save products you're interested in by clicking the heart icon
            </p>
            <Link to="/products">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlists.map((item) => {
              const product = item.product;
              const isRemoving = removing === product?.id;
              const isMoving = movingToCart === product?.id;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Thumbnail */}
                  <Link to={`/products/${product?.slug}`}>
                    <div className="relative aspect-video bg-gray-100">
                      <img
                        src={product?.thumbnail_url || product?.images?.[0]?.image_url || '/placeholder.png'}
                        alt={product?.title}
                        className="w-full h-full object-cover"
                      />
                      {product?.is_free && (
                        <div className="absolute top-3 right-3">
                          <span className="px-2 py-1 bg-green-500 text-white text-xs font-medium rounded-lg">
                            FREE
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-4">
                    <Link to={`/products/${product?.slug}`}>
                      <h3 className="font-semibold text-gray-900 line-clamp-1 mb-1 hover:text-orange-500 transition-colors">
                        {product?.title}
                      </h3>
                    </Link>

                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-gray-600">
                        {(Number(product?.rating_avg) || 0).toFixed(1)}
                      </span>
                      <span className="text-sm text-gray-400">
                        ({product?.reviews_count || 0})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      {product?.is_free ? (
                        <span className="text-lg font-bold text-green-600">Free</span>
                      ) : (
                        <span className="text-lg font-bold text-gray-900">
                          {formatPrice(product?.price)}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => handleMoveToCart(product?.id)}
                        disabled={isMoving || product?.status !== 'published'}
                        className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                      >
                        {isMoving ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add to Cart
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleRemove(product?.id)}
                        disabled={isRemoving}
                        className="text-red-500 border-red-200 hover:bg-red-50"
                      >
                        {isRemoving ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Suggestion */}
        {wishlists.length > 0 && (
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Discover more products</h3>
                <p className="text-gray-600 mt-1">Find your next favorite digital product</p>
              </div>
              <Link to="/products">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                  <Package className="w-4 h-4 mr-2" />
                  Browse Products
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Wishlist;
