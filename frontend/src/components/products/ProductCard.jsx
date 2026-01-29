import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { useAuth } from '../../contexts/AuthContext';
import { cartService } from '../../services/cartService';
import { wishlistService } from '../../services/wishlistService';
import {
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Clock,
  Users,
  BookOpen,
  Bot,
  FileCode,
  Package,
  Loader2
} from 'lucide-react';

const productTypeIcons = {
  course: BookOpen,
  ai_agent: Bot,
  template: FileCode,
  software: Package,
  ebook: BookOpen,
};

const productTypeLabels = {
  course: 'Course',
  ai_agent: 'AI Agent',
  template: 'Template',
  software: 'Software',
  ebook: 'E-Book',
};

const ProductCard = ({ product, variant = 'default', onCartUpdate }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [addingToCart, setAddingToCart] = useState(false);
  const [togglingWishlist, setTogglingWishlist] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const {
    id,
    title,
    slug,
    short_description,
    price,
    is_free,
    product_type = 'course',
    thumbnail_url,
    images,
    rating_avg: rawRating = 0,
    total_sales = 0,
    instructor,
    category,
  } = product;

  // Ensure rating_avg is a valid number
  const rating_avg = Number(rawRating) || 0;

  const TypeIcon = productTypeIcons[product_type] || Package;
  const typeLabel = productTypeLabels[product_type] || 'Product';

  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(price);
  };

  // Default thumbnail - use first image URL from images array, fallback to thumbnail_url, then default
  const defaultThumbnail = `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop`;
  const imageUrl = images?.[0]?.image_url || thumbnail_url || defaultThumbnail;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setAddingToCart(true);
    try {
      await cartService.addItem(id);
      if (onCartUpdate) onCartUpdate();
      alert('Added to cart!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleToggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setTogglingWishlist(true);
    try {
      const res = await wishlistService.toggle(id);
      setIsWishlisted(res.in_wishlist);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update wishlist');
    } finally {
      setTogglingWishlist(false);
    }
  };

  if (variant === 'horizontal') {
    return (
      <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-orange-200 transition-all duration-300 flex">
        {/* Image */}
        <div className="relative w-48 h-48 flex-shrink-0 overflow-hidden">
          <img
            src={thumbnail_url || defaultThumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center space-x-1 text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
              <TypeIcon className="w-3 h-3" />
              <span>{typeLabel}</span>
            </span>
            <button
              onClick={handleToggleWishlist}
              disabled={togglingWishlist}
              className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
            >
              {togglingWishlist ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Heart className={`w-4 h-4 ${isWishlisted ? 'text-red-500 fill-red-500' : ''}`} />
              )}
            </button>
          </div>

          <Link to={`/products/${slug}`}>
            <h3 className="font-semibold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-1 mb-1">
              {title}
            </h3>
          </Link>

          <p className="text-sm text-gray-500 line-clamp-2 mb-auto">{short_description}</p>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-gray-700">{rating_avg.toFixed(1)}</span>
            </div>
            {is_free ? (
              <span className="text-lg font-bold text-green-600">Free</span>
            ) : (
              <span className="text-lg font-bold text-orange-500">{formatPrice(price)}</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-orange-200 transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="inline-flex items-center space-x-1 text-xs font-medium text-white bg-black/50 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
            <TypeIcon className="w-3 h-3" />
            <span>{typeLabel}</span>
          </span>

          {is_free && (
            <span className="text-xs font-bold text-white bg-green-500 px-2.5 py-1.5 rounded-full">
              FREE
            </span>
          )}
        </div>

        {/* Quick Actions - Show on Hover */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleToggleWishlist}
            disabled={togglingWishlist}
            className="p-2.5 bg-white rounded-full shadow-lg hover:bg-orange-50 transition-colors"
          >
            {togglingWishlist ? (
              <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
            ) : (
              <Heart className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-red-500' : 'text-gray-600 hover:text-red-500'}`} />
            )}
          </button>
          <Link to={`/products/${slug}`}>
            <button className="p-2.5 bg-white rounded-full shadow-lg hover:bg-orange-50 transition-colors">
              <Eye className="w-5 h-5 text-gray-600" />
            </button>
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={addingToCart}
            className="p-2.5 bg-orange-500 rounded-full shadow-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
          >
            {addingToCart ? (
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            ) : (
              <ShoppingCart className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        {category && (
          <Link to={`/categories/${category.slug}`} className="text-xs font-medium text-orange-500 hover:text-orange-600 uppercase tracking-wide">
            {category.name}
          </Link>
        )}

        {/* Title */}
        <Link to={`/products/${slug}`}>
          <h3 className="mt-1 font-semibold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2 min-h-[3rem]">
            {title}
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">
          {short_description}
        </p>

        {/* Meta Info */}
        <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-medium text-gray-700">{rating_avg.toFixed(1)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{total_sales.toLocaleString()}</span>
          </div>
        </div>

        {/* Instructor */}
        {instructor && (
          <div className="mt-3 flex items-center space-x-2">
            <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-semibold text-orange-600">
                {instructor.name?.charAt(0)}
              </span>
            </div>
            <span className="text-sm text-gray-600">{instructor.name}</span>
          </div>
        )}

        {/* Price & CTA */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            {is_free ? (
              <span className="text-xl font-bold text-green-600">Free</span>
            ) : (
              <>
                <span className="text-xl font-bold text-orange-500">{formatPrice(price)}</span>
              </>
            )}
          </div>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={addingToCart}
            className="bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-50"
          >
            {addingToCart ? (
              <Loader2 className="w-4 h-4 mr-1 animate-spin" />
            ) : (
              <ShoppingCart className="w-4 h-4 mr-1" />
            )}
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
