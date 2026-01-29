import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ProductCard from '../../components/products/ProductCard';
import { Button } from '../../components/ui/button';
import { productService } from '../../services/productService';
import { reviewService } from '../../services/reviewService';
import { cartService } from '../../services/cartService';
import { useAuth } from '../../contexts/AuthContext';
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Play,
  Clock,
  Users,
  Award,
  CheckCircle,
  Globe,
  FileText,
  Download,
  MessageCircle,
  ThumbsUp,
  ChevronRight,
  ChevronLeft,
  Loader2,
  BookOpen,
  Bot,
  FileCode,
  Package,
  Image as ImageIcon
} from 'lucide-react';

const productTypeIcons = {
  course: BookOpen,
  ai_agent: Bot,
  template: FileCode,
  software: Package,
  ebook: BookOpen,
};

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'content', label: 'Content' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'instructor', label: 'Instructor' },
];

const ProductDetail = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [reviewsData, setReviewsData] = useState({
    rating_distribution: {},
    average_rating: 0,
    total_reviews: 0,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const [productRes, relatedRes] = await Promise.all([
          productService.getBySlug(slug),
          productService.getRelated(slug),
        ]);
        setProduct(productRes.product);
        setRelatedProducts(relatedRes.products || []);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  // Fetch reviews when reviews tab is active
  useEffect(() => {
    const fetchReviews = async () => {
      if (activeTab === 'reviews' && product) {
        try {
          const response = await reviewService.getByProduct(slug);
          setReviews(response.reviews?.data || []);
          setReviewsData({
            rating_distribution: response.rating_distribution || {},
            average_rating: response.average_rating || product.rating_avg,
            total_reviews: response.total_reviews || 0,
          });
        } catch (error) {
          console.error('Error fetching reviews:', error);
        }
      }
    };

    fetchReviews();
  }, [activeTab, product, slug]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    setAddingToCart(true);
    try {
      await cartService.addItem(product.id);
      alert('Product added to cart!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(price);
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/products">
            <Button className="bg-orange-500 hover:bg-orange-600">Browse Products</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const TypeIcon = productTypeIcons[product.product_type] || Package;
  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-orange-500">Home</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link to="/products" className="text-gray-500 hover:text-orange-500">Products</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link to={`/categories/${product.category.slug}`} className="text-gray-500 hover:text-orange-500">
              {product.category.name}
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium truncate max-w-xs">{product.title}</span>
          </nav>
        </div>
      </div>

      {/* Product Header */}
      <div className="bg-white py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left - Image Gallery */}
            <div className="lg:col-span-3">
              {/* Main Image */}
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg mb-4">
                <img
                  src={product.images?.[selectedImageIndex]?.image_url || product.thumbnail_url}
                  alt={product.images?.[selectedImageIndex]?.alt_text || product.title}
                  className="w-full h-full object-cover"
                />
                {product.preview_url && selectedImageIndex === 0 && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-xl">
                      <Play className="w-8 h-8 text-orange-500 ml-1" fill="currentColor" />
                    </button>
                  </div>
                )}
                {product.preview_url && selectedImageIndex === 0 && (
                  <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 text-sm font-medium px-3 py-1.5 rounded-full">
                    Preview available
                  </span>
                )}

                {/* Navigation Arrows */}
                {product.images && product.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={() => setSelectedImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                {product.images && product.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-sm font-medium px-3 py-1.5 rounded-full flex items-center space-x-1.5">
                    <ImageIcon className="w-4 h-4" />
                    <span>{selectedImageIndex + 1} / {product.images.length}</span>
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-3 overflow-x-auto pb-2">
                  {product.images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all ${
                        selectedImageIndex === index
                          ? 'ring-2 ring-orange-500 ring-offset-2'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image.image_url}
                        alt={image.alt_text || `Image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {index === 0 && product.preview_url && (
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white" fill="currentColor" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Product Info Below Image on Mobile */}
              <div className="lg:hidden mt-6">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="inline-flex items-center space-x-1 text-sm font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                    <TypeIcon className="w-4 h-4" />
                    <span>{product.product_type === 'course' ? 'Course' : product.product_type}</span>
                  </span>
                  <Link to={`/categories/${product.category.slug}`} className="text-sm text-gray-500 hover:text-orange-500">
                    {product.category.name}
                  </Link>
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.title}</h1>
                <p className="text-gray-600 mb-4">{product.short_description}</p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{product.rating_avg}</span>
                    <span className="text-gray-500">({product.total_reviews})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{product.total_sales.toLocaleString()} students</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                  <img
                    src={product.instructor.avatar}
                    alt={product.instructor.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs text-gray-500">Created by</p>
                    <p className="font-medium text-gray-900">{product.instructor.name}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Purchase Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden lg:sticky lg:top-24">
                {/* Product Info - Desktop Only */}
                <div className="hidden lg:block p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="inline-flex items-center space-x-1 text-sm font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                      <TypeIcon className="w-4 h-4" />
                      <span>{product.product_type === 'course' ? 'Course' : product.product_type}</span>
                    </span>
                    <Link to={`/categories/${product.category.slug}`} className="text-sm text-gray-500 hover:text-orange-500">
                      {product.category.name}
                    </Link>
                  </div>

                  <h1 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h1>
                  <p className="text-gray-600 text-sm mb-4">{product.short_description}</p>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-gray-900">{product.rating_avg}</span>
                      <span className="text-gray-500 text-sm">({product.total_reviews})</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600 text-sm">
                      <Users className="w-4 h-4" />
                      <span>{product.total_sales.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{formatDuration(product.total_duration)}</span>
                    </div>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={product.instructor.avatar}
                      alt={product.instructor.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
                    />
                    <div>
                      <p className="text-xs text-gray-500">Created by</p>
                      <p className="font-medium text-gray-900">{product.instructor.name}</p>
                    </div>
                  </div>
                </div>

                {/* Purchase Section */}
                <div className="p-6">
                  <div className="flex items-baseline space-x-3 mb-4">
                    {product.is_free ? (
                      <span className="text-3xl font-bold text-green-600">Free</span>
                    ) : (
                      <>
                        <span className="text-3xl font-bold text-gray-900">{formatPrice(product.price)}</span>
                        {product.original_price && (
                          <>
                            <span className="text-lg text-gray-400 line-through">{formatPrice(product.original_price)}</span>
                            <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                              {discount}% OFF
                            </span>
                          </>
                        )}
                      </>
                    )}
                  </div>

                  <div className="space-y-3 mb-6">
                    <Button
                      onClick={handleAddToCart}
                      disabled={addingToCart}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg font-semibold"
                    >
                      {addingToCart ? (
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      ) : (
                        <ShoppingCart className="w-5 h-5 mr-2" />
                      )}
                      {addingToCart ? 'Adding...' : 'Add to Cart'}
                    </Button>
                    <Button variant="outline" className="w-full py-6 text-lg border-2">
                      Buy Now
                    </Button>
                  </div>

                  <div className="flex items-center justify-center space-x-6 mb-6">
                    <button
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className={`flex items-center space-x-1.5 text-sm font-medium ${isWishlisted ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                      <span>Wishlist</span>
                    </button>
                    <button className="flex items-center space-x-1.5 text-sm font-medium text-gray-500 hover:text-gray-700">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>

                  {/* Features */}
                  <div className="border-t border-gray-100 pt-6 space-y-3">
                    <h4 className="font-semibold text-gray-900 text-sm mb-3">This course includes:</h4>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Clock className="w-5 h-5 text-orange-500" />
                      <span>{formatDuration(product.total_duration)} of content</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <FileText className="w-5 h-5 text-orange-500" />
                      <span>{product.total_lessons} lessons</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Download className="w-5 h-5 text-orange-500" />
                      <span>Downloadable resources</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Globe className="w-5 h-5 text-orange-500" />
                      <span>Full lifetime access</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Award className="w-5 h-5 text-orange-500" />
                      <span>Certificate of completion</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-12">
              {/* What You'll Learn */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {product.learning_points?.length > 0 ? (
                      product.learning_points.map((point, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{point}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500">No learning points available</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Requirements */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Requirements</h2>
                <ul className="space-y-3">
                  {product.requirements?.length > 0 ? (
                    product.requirements.map((req, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))
                  ) : (
                    <p className="text-gray-500">No requirements specified</p>
                  )}
                </ul>
              </section>

              {/* Description */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Description</h2>
                <div
                  className="prose prose-gray max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              </section>
            </div>
          )}

          {/* Content Tab */}
          {activeTab === 'content' && (
            <div>
              {product.course_content && product.course_content.length > 0 ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Course Content</h2>
                    <p className="text-sm text-gray-500">
                      {product.course_content.length} sections • {product.total_lessons || 0} lessons • {formatDuration(product.total_duration || 0)}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {product.course_content.map((section, index) => (
                  <div
                    key={section.id}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <div className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center font-semibold text-sm">
                          {index + 1}
                        </span>
                        <div>
                          <h3 className="font-semibold text-gray-900">{section.title}</h3>
                          <p className="text-sm text-gray-500">
                            {section.lessons} lessons • {formatDuration(section.duration)}
                          </p>
                        </div>
                      </div>
                      {section.is_preview && (
                        <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded">
                          Preview
                        </span>
                      )}
                    </div>
                  </div>
                ))}  
                  </div>
                </>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No course content available</p>
                </div>
              )}
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Student Reviews</h2>
              </div>

              {/* Rating Overview */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
                <div className="flex flex-col md:flex-row md:items-center gap-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 mb-2">{reviewsData.average_rating || product.rating_avg}</div>
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < Math.floor(reviewsData.average_rating || product.rating_avg) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{reviewsData.total_reviews || product.reviews_count || 0} reviews</p>
                  </div>

                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const count = reviewsData.rating_distribution[rating] || 0;
                      const percentage = reviewsData.total_reviews > 0
                        ? Math.round((count / reviewsData.total_reviews) * 100)
                        : 0;
                      return (
                        <div key={rating} className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1 w-12">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-gray-600">{rating}</span>
                          </div>
                          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-400 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-500 w-10">{percentage}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-6">
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No reviews yet. Be the first to review this product!</p>
                  </div>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-xl border border-gray-200 p-6">
                      <div className="flex items-start space-x-4">
                        <img
                          src={review.user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.user?.name || 'User')}&background=f97316&color=fff`}
                          alt={review.user?.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">{review.user?.name}</h4>
                              <div className="flex items-center space-x-2">
                                <div className="flex items-center space-x-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-gray-500">
                                  {new Date(review.created_at).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-4">{review.comment}</p>
                          <div className="flex items-center space-x-4">
                            <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700">
                              <ThumbsUp className="w-4 h-4" />
                              <span>Helpful</span>
                            </button>
                            <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700">
                              <MessageCircle className="w-4 h-4" />
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {reviews.length > 0 && (
                <div className="mt-8 text-center">
                  <Button variant="outline">Load More Reviews</Button>
                </div>
              )}
            </div>
          )}

          {/* Instructor Tab */}
          {activeTab === 'instructor' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About the Instructor</h2>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <img
                    src={product.instructor.avatar}
                    alt={product.instructor.name}
                    className="w-32 h-32 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.instructor.name}</h3>
                    <p className="text-gray-600 mb-4">{product.instructor.bio || 'No bio available'}</p>

                    <div className="flex flex-wrap gap-6 text-sm">
                      {product.instructor.rating && (
                        <div className="flex items-center space-x-2">
                          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                          <span className="font-semibold">{product.instructor.rating}</span>
                          <span className="text-gray-500">Instructor Rating</span>
                        </div>
                      )}
                      {product.instructor.total_students !== undefined && (
                        <div className="flex items-center space-x-2">
                          <Users className="w-5 h-5 text-gray-400" />
                          <span className="font-semibold">{product.instructor.total_students.toLocaleString()}</span>
                          <span className="text-gray-500">Students</span>
                        </div>
                      )}
                      {product.instructor.total_courses && (
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-5 h-5 text-gray-400" />
                          <span className="font-semibold">{product.instructor.total_courses}</span>
                          <span className="text-gray-500">Courses</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">You May Also Like</h2>
              <Link to="/products" className="text-orange-500 hover:text-orange-600 font-medium">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;
