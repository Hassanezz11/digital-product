import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { categoryService } from '../../services/categoryService';
import {
  BookOpen,
  Bot,
  FileCode,
  Palette,
  Camera,
  Music,
  Briefcase,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Loader2,
  FolderOpen
} from 'lucide-react';

// Icon mapping based on category icon field or slug
const iconMap = {
  'book-open': BookOpen,
  'bot': Bot,
  'file-code': FileCode,
  'palette': Palette,
  'camera': Camera,
  'music': Music,
  'briefcase': Briefcase,
  'trending-up': TrendingUp,
  'courses': BookOpen,
  'ai-agents': Bot,
  'templates': FileCode,
  'design': Palette,
  'photography': Camera,
  'audio': Music,
  'business': Briefcase,
  'marketing': TrendingUp,
};

// Color schemes for categories
const colorSchemes = [
  { color: 'text-blue-500', bgColor: 'bg-blue-50', borderColor: 'border-blue-200', hoverBg: 'hover:bg-blue-50' },
  { color: 'text-purple-500', bgColor: 'bg-purple-50', borderColor: 'border-purple-200', hoverBg: 'hover:bg-purple-50' },
  { color: 'text-orange-500', bgColor: 'bg-orange-50', borderColor: 'border-orange-200', hoverBg: 'hover:bg-orange-50' },
  { color: 'text-pink-500', bgColor: 'bg-pink-50', borderColor: 'border-pink-200', hoverBg: 'hover:bg-pink-50' },
  { color: 'text-green-500', bgColor: 'bg-green-50', borderColor: 'border-green-200', hoverBg: 'hover:bg-green-50' },
  { color: 'text-red-500', bgColor: 'bg-red-50', borderColor: 'border-red-200', hoverBg: 'hover:bg-red-50' },
  { color: 'text-gray-700', bgColor: 'bg-gray-50', borderColor: 'border-gray-200', hoverBg: 'hover:bg-gray-50' },
  { color: 'text-teal-500', bgColor: 'bg-teal-50', borderColor: 'border-teal-200', hoverBg: 'hover:bg-teal-50' },
];

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAll();
        setCategories(response.categories || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Helper to get icon component
  const getIcon = (category) => {
    if (category.icon && iconMap[category.icon]) {
      return iconMap[category.icon];
    }
    if (iconMap[category.slug]) {
      return iconMap[category.slug];
    }
    return FolderOpen;
  };

  // Helper to get color scheme
  const getColorScheme = (index) => {
    return colorSchemes[index % colorSchemes.length];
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
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Explore by Category</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Browse All Categories
          </h1>
          <p className="text-orange-100 text-lg max-w-2xl mx-auto">
            Discover thousands of digital products organized into categories.
            Find exactly what you need for your next project.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Categories */}
        {categories.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {categories.slice(0, 2).map((category, index) => {
              const Icon = getIcon(category);
              const colors = getColorScheme(index);
              return (
                <Link
                  key={category.slug}
                  to={`/categories/${category.slug}`}
                  className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative p-8">
                    <div className={`w-16 h-16 ${colors.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-8 h-8 ${colors.color}`} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                      {category.name}
                    </h2>
                    <p className="text-gray-600 mb-6 line-clamp-2">
                      {category.description || 'Explore our collection of digital products in this category.'}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">{category.products_count || 0}</span> products
                      </span>
                      <span className="inline-flex items-center space-x-1 text-orange-500 font-medium group-hover:translate-x-1 transition-transform">
                        <span>Browse</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* All Categories Grid */}
        {categories.length > 2 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(2).map((category, index) => {
              const Icon = getIcon(category);
              const colors = getColorScheme(index + 2);
              return (
                <Link
                  key={category.slug}
                  to={`/categories/${category.slug}`}
                  className={`group bg-white rounded-xl shadow-sm border ${colors.borderColor} p-6 ${colors.hoverBg} hover:shadow-lg hover:border-orange-200 transition-all duration-300`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 ${colors.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-7 h-7 ${colors.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-orange-500 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                        {category.description || 'Explore products in this category.'}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                          {category.products_count || 0} products
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {categories.length === 0 && (
          <div className="text-center py-16">
            <FolderOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Categories Yet</h3>
            <p className="text-gray-500">Categories will appear here once they are added.</p>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400">Digital Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">8</div>
              <div className="text-gray-400">Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">10K+</div>
              <div className="text-gray-400">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">4.8</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Categories;
