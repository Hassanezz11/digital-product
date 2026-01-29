import { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Calendar, User, ArrowRight, Tag, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { blogService } from '../../services/blogService';

const Blog = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('All');
  const [blogPosts, setBlogPosts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [loading, setLoading] = useState(true);
  const [blogNewsletterEmail, setBlogNewsletterEmail] = useState('');
  const [blogNewsletterLoading, setBlogNewsletterLoading] = useState(false);
  const [blogNewsletterMsg, setBlogNewsletterMsg] = useState('');
  const [blogNewsletterErr, setBlogNewsletterErr] = useState('');

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const params = {};
        if (activeCategory !== 'All') {
          params.category = activeCategory;
        }
        const response = await blogService.getAll(params);
        // console.log('Blog API Response:', response);
        // console.log('response.posts:', response.posts);
        // console.log('response.data:', response.data);
        setBlogPosts(response.posts || response.data || []);

        // Extract unique categories from posts if not already loaded
        if (categories.length === 1) {
          const uniqueCategories = ['All', ...new Set(
            (response.posts || response.data || [])
              .map(p => p.category)
              .filter(Boolean)
          )];
          setCategories(uniqueCategories);
        }
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setBlogPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, [activeCategory]);

  const handleBlogNewsletter = async (e) => {
    e.preventDefault();
    if (!blogNewsletterEmail.trim()) return;
    setBlogNewsletterLoading(true);
    setBlogNewsletterMsg('');
    setBlogNewsletterErr('');
    try {
      const res = await api.post('/newsletter/subscribe', { email: blogNewsletterEmail });
      setBlogNewsletterMsg(res.data.message);
      setBlogNewsletterEmail('');
    } catch (err) {
      setBlogNewsletterErr(err.response?.data?.message || 'Failed to subscribe.');
    } finally {
      setBlogNewsletterLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            DigitalMarket Blog
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            Insights, trends, and stories from the world of digital products
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full border transition-colors ${
                  activeCategory === category
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
            </div>
          ) : blogPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No blog posts found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gray-200 relative">
                    <img
                      src={post.featured_image || '/api/placeholder/400/250'}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    {post.category && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {post.category}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{post.author?.name || 'Admin'}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.published_at || post.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <Link to={`/blog/${post.slug}`}>
                      <Button variant="outline" className="w-full group">
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8">
            Subscribe to our newsletter for the latest insights and updates
          </p>
          <form onSubmit={handleBlogNewsletter} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={blogNewsletterEmail}
              onChange={(e) => setBlogNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder:text-gray-400 focus:border-orange-500 focus:outline-none"
            />
            <Button type="submit" disabled={blogNewsletterLoading} className="bg-orange-500 hover:bg-orange-600 px-8">
              {blogNewsletterLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Subscribe'}
            </Button>
          </form>
          {blogNewsletterMsg && (
            <div className="flex items-center justify-center space-x-2 mt-4 text-green-400 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>{blogNewsletterMsg}</span>
            </div>
          )}
          {blogNewsletterErr && (
            <p className="mt-4 text-red-400 text-sm text-center">{blogNewsletterErr}</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;