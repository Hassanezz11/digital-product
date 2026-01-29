import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import ProductCard from '../products/ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';

// Mock data - will be replaced with API data
const mockProducts = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp 2024',
    slug: 'complete-web-development-bootcamp-2024',
    short_description: 'Learn HTML, CSS, JavaScript, React, Node.js, and more. Become a full-stack developer.',
    price: 1299,
    is_free: false,
    product_type: 'course',
    thumbnail_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
    rating_avg: 4.8,
    total_sales: 2540,
    category: { name: 'Web Development', slug: 'web-development' },
    instructor: { name: 'John Doe' },
  },
  {
    id: 2,
    title: 'AI Customer Support Agent',
    slug: 'ai-customer-support-agent',
    short_description: 'Automate your customer support with our intelligent AI agent. 24/7 availability.',
    price: 2999,
    is_free: false,
    product_type: 'ai_agent',
    thumbnail_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
    rating_avg: 4.9,
    total_sales: 890,
    category: { name: 'AI & Automation', slug: 'ai-automation' },
    instructor: { name: 'AI Labs' },
  },
  {
    id: 3,
    title: 'Premium Dashboard UI Kit',
    slug: 'premium-dashboard-ui-kit',
    short_description: 'Modern admin dashboard template with 100+ components and 50+ pages.',
    price: 499,
    is_free: false,
    product_type: 'template',
    thumbnail_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    rating_avg: 4.7,
    total_sales: 1250,
    category: { name: 'Templates', slug: 'templates' },
    instructor: { name: 'Design Studio' },
  },
  {
    id: 4,
    title: 'Introduction to Machine Learning',
    slug: 'introduction-to-machine-learning',
    short_description: 'Start your ML journey with this comprehensive beginner-friendly course.',
    price: 0,
    is_free: true,
    product_type: 'course',
    thumbnail_url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop',
    rating_avg: 4.6,
    total_sales: 5200,
    category: { name: 'Machine Learning', slug: 'machine-learning' },
    instructor: { name: 'Dr. Sarah Chen' },
  },
];

const FeaturedProducts = ({ products = mockProducts, title = 'Featured Products' }) => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Top Picks</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {title}
            </h2>
            <p className="mt-2 text-gray-600 max-w-2xl">
              Discover our most popular digital products, loved by thousands of customers worldwide.
            </p>
          </div>

          <Link to="/products" className="mt-6 md:mt-0">
            <Button variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-50">
              View All Products
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl shadow-lg">
            <div className="text-white">
              <h3 className="text-xl font-bold">Can't find what you're looking for?</h3>
              <p className="text-orange-100">Browse our complete catalog with 500+ products</p>
            </div>
            <Link to="/products">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                Explore All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
