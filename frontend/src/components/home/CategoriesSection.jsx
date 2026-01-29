import { Link } from 'react-router-dom';
import {
  BookOpen,
  Bot,
  FileCode,
  Palette,
  Camera,
  Music,
  Briefcase,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Online Courses',
    slug: 'courses',
    description: 'Learn new skills from experts',
    icon: BookOpen,
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-500',
    productCount: 150,
  },
  {
    id: 2,
    name: 'AI Agents',
    slug: 'ai-agents',
    description: 'Automate your workflow',
    icon: Bot,
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
    textColor: 'text-purple-500',
    productCount: 45,
  },
  {
    id: 3,
    name: 'Templates',
    slug: 'templates',
    description: 'Kickstart your projects',
    icon: FileCode,
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50',
    textColor: 'text-orange-500',
    productCount: 200,
  },
  {
    id: 4,
    name: 'Design Assets',
    slug: 'design-assets',
    description: 'Graphics and UI kits',
    icon: Palette,
    color: 'bg-pink-500',
    lightColor: 'bg-pink-50',
    textColor: 'text-pink-500',
    productCount: 120,
  },
  {
    id: 5,
    name: 'Photography',
    slug: 'photography',
    description: 'Presets and tutorials',
    icon: Camera,
    color: 'bg-green-500',
    lightColor: 'bg-green-50',
    textColor: 'text-green-500',
    productCount: 80,
  },
  {
    id: 6,
    name: 'Audio & Music',
    slug: 'audio-music',
    description: 'Sounds and music packs',
    icon: Music,
    color: 'bg-red-500',
    lightColor: 'bg-red-50',
    textColor: 'text-red-500',
    productCount: 65,
  },
  {
    id: 7,
    name: 'Business',
    slug: 'business',
    description: 'Tools for entrepreneurs',
    icon: Briefcase,
    color: 'bg-gray-700',
    lightColor: 'bg-gray-50',
    textColor: 'text-gray-700',
    productCount: 95,
  },
  {
    id: 8,
    name: 'Marketing',
    slug: 'marketing',
    description: 'Grow your business',
    icon: TrendingUp,
    color: 'bg-teal-500',
    lightColor: 'bg-teal-50',
    textColor: 'text-teal-500',
    productCount: 75,
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our diverse collection of digital products across multiple categories.
            Find exactly what you need to level up your skills and projects.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={`/categories/${category.slug}`}
                className="group relative p-6 rounded-2xl border border-gray-100 bg-white hover:border-orange-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Background Decoration */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 ${category.lightColor} rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500`} />

                {/* Icon */}
                <div className={`relative w-14 h-14 ${category.lightColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${category.textColor}`} />
                </div>

                {/* Content */}
                <h3 className="relative font-semibold text-gray-900 group-hover:text-orange-500 transition-colors mb-1">
                  {category.name}
                </h3>
                <p className="relative text-sm text-gray-500 mb-3">
                  {category.description}
                </p>

                {/* Product Count */}
                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-400">
                    {category.productCount} products
                  </span>
                  <ArrowRight className="w-4 h-4 text-orange-500 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="mt-10 text-center">
          <Link
            to="/categories"
            className="inline-flex items-center space-x-2 text-orange-500 hover:text-orange-600 font-semibold group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
