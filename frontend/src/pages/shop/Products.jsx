import { useState, useEffect } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ProductCard from '../../components/products/ProductCard';
import ProductFilters from '../../components/products/ProductFilters';
import { Button } from '../../components/ui/button';
import { productService } from '../../services/productService';
import {
  Grid3X3,
  List,
  SlidersHorizontal,
  X,
  ChevronDown,
  Search,
  Loader2
} from 'lucide-react';

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

const Products = () => {
  const { categorySlug } = useParams(); // Get category from URL path /categories/:categorySlug
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 1,
    total: 0,
  });

  // Get filters from URL - categorySlug from path takes priority over query param
  const categoryFilter = categorySlug || searchParams.get('category') || '';
  const typeFilter = searchParams.get('type') || '';
  const priceFilter = searchParams.get('price') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Build API params
        const params = {
          page: currentPage,
          per_page: 12,
        };

        // Search
        if (searchQuery) {
          params.search = searchQuery;
        }

        // Category filter
        if (categoryFilter) {
          params.category = categoryFilter;
        }

        // Type filter
        if (typeFilter) {
          params.type = typeFilter;
        }

        // Price filter
        if (priceFilter === 'free') {
          params.is_free = true;
        }

        // Sorting
        switch (sortBy) {
          case 'popular':
            params.sort_by = 'total_sales';
            params.sort_order = 'desc';
            break;
          case 'price-low':
            params.sort_by = 'price';
            params.sort_order = 'asc';
            break;
          case 'price-high':
            params.sort_by = 'price';
            params.sort_order = 'desc';
            break;
          case 'rating':
            params.sort_by = 'rating_avg';
            params.sort_order = 'desc';
            break;
          default:
            params.sort_by = 'created_at';
            params.sort_order = 'desc';
        }

        const response = await productService.getAll(params);
        setProducts(response.data || []);
        setPagination({
          currentPage: response.current_page || 1,
          lastPage: response.last_page || 1,
          total: response.total || 0,
        });
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, categoryFilter, typeFilter, priceFilter, sortBy, currentPage]);

  const handleFilterChange = (filters) => {
    // Special handling for category changes when on /categories/:categorySlug path
    if ('category' in filters && categorySlug) {
      const newCategory = filters.category;
      const otherParams = new URLSearchParams(searchParams);
      otherParams.delete('category');

      // Remove category from filters object since we're handling it via navigation
      const otherFilters = { ...filters };
      delete otherFilters.category;

      // Apply other filter changes to params
      Object.entries(otherFilters).forEach(([key, value]) => {
        if (value) {
          otherParams.set(key, value);
        } else {
          otherParams.delete(key);
        }
      });

      const queryString = otherParams.toString();

      if (newCategory) {
        // Navigate to the new category path
        navigate(`/categories/${newCategory}${queryString ? `?${queryString}` : ''}`);
      } else {
        // Clearing category - go to /products
        navigate(`/products${queryString ? `?${queryString}` : ''}`);
      }
      return;
    }

    const newParams = new URLSearchParams(searchParams);

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });

    setSearchParams(newParams);
  };

  const clearFilters = () => {
    // If we're on /categories/:categorySlug path, navigate to /products to clear the category
    if (categorySlug) {
      navigate('/products');
    } else {
      setSearchParams({});
    }
    setSearchQuery('');
  };

  // Handle removing the category filter specifically
  const clearCategoryFilter = () => {
    if (categorySlug) {
      // Navigate to /products with current search params (minus category)
      const params = new URLSearchParams(searchParams);
      params.delete('category');
      const queryString = params.toString();
      navigate(queryString ? `/products?${queryString}` : '/products');
    } else {
      handleFilterChange({ category: '' });
    }
  };

  const handlePageChange = (page) => {
    const newParams = new URLSearchParams(searchParams);
    if (page > 1) {
      newParams.set('page', page.toString());
    } else {
      newParams.delete('page');
    }
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFiltersCount = [categoryFilter, typeFilter, priceFilter].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Explore Our Products
            </h1>
            <p className="text-orange-100 max-w-2xl mx-auto mb-8">
              Discover thousands of digital products including courses, AI agents, templates, and more.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-0 shadow-lg focus:ring-4 focus:ring-orange-300 outline-none text-gray-900"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <ProductFilters
              filters={{ category: categoryFilter, type: typeFilter, price: priceFilter }}
              onFilterChange={handleFilterChange}
            />
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    className="lg:hidden flex items-center space-x-2"
                    onClick={() => setShowFilters(true)}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Filters</span>
                    {activeFiltersCount > 0 && (
                      <span className="w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">
                        {activeFiltersCount}
                      </span>
                    )}
                  </Button>

                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{pagination.total}</span> products found
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:border-orange-500"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>

                  {/* View Mode Toggle */}
                  <div className="hidden sm:flex items-center bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md transition-colors ${
                        viewMode === 'grid' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md transition-colors ${
                        viewMode === 'list' ? 'bg-white shadow-sm text-orange-500' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {activeFiltersCount > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-2">
                  <span className="text-sm text-gray-500">Active filters:</span>
                  {categoryFilter && (
                    <span className="inline-flex items-center space-x-1 bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm">
                      <span>{categoryFilter}</span>
                      <button onClick={clearCategoryFilter}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {typeFilter && (
                    <span className="inline-flex items-center space-x-1 bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm">
                      <span>{typeFilter}</span>
                      <button onClick={() => handleFilterChange({ type: '' })}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {priceFilter && (
                    <span className="inline-flex items-center space-x-1 bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm">
                      <span>{priceFilter}</span>
                      <button onClick={() => handleFilterChange({ price: '' })}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-500 hover:text-orange-500 underline"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Products */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
                <Button onClick={clearFilters} className="bg-orange-500 hover:bg-orange-600">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant={viewMode === 'list' ? 'horizontal' : 'default'}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {products.length > 0 && pagination.lastPage > 1 && (
              <div className="mt-8 flex items-center justify-center space-x-2">
                <Button
                  variant="outline"
                  disabled={pagination.currentPage === 1}
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                >
                  Previous
                </Button>
                {[...Array(pagination.lastPage)].map((_, index) => {
                  const page = index + 1;
                  // Show first, last, current, and pages around current
                  if (
                    page === 1 ||
                    page === pagination.lastPage ||
                    (page >= pagination.currentPage - 1 && page <= pagination.currentPage + 1)
                  ) {
                    return (
                      <Button
                        key={page}
                        variant={page === pagination.currentPage ? 'default' : 'outline'}
                        className={page === pagination.currentPage ? 'bg-orange-500 hover:bg-orange-600' : ''}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </Button>
                    );
                  } else if (
                    page === pagination.currentPage - 2 ||
                    page === pagination.currentPage + 2
                  ) {
                    return <span key={page} className="px-2">...</span>;
                  }
                  return null;
                })}
                <Button
                  variant="outline"
                  disabled={pagination.currentPage === pagination.lastPage}
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4">
              <ProductFilters
                filters={{ category: categoryFilter, type: typeFilter, price: priceFilter }}
                onFilterChange={(filters) => {
                  handleFilterChange(filters);
                  setShowFilters(false);
                }}
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Products;
