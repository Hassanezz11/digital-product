import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Search, HelpCircle, Book, MessageCircle, CreditCard, Download, Users, Shield } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const HelpCenter = () => {
  const { t } = useTranslation();

  const helpCategories = [
    {
      icon: Users,
      title: 'Getting Started',
      description: 'Learn the basics of using DigitalMarket',
      articles: 12
    },
    {
      icon: CreditCard,
      title: 'Billing & Payments',
      description: 'Manage your subscriptions and payments',
      articles: 8
    },
    {
      icon: Download,
      title: 'Downloads & Access',
      description: 'Access and download your purchased products',
      articles: 6
    },
    {
      icon: Shield,
      title: 'Account & Security',
      description: 'Manage your account settings and security',
      articles: 10
    },
    {
      icon: Book,
      title: 'Creator Resources',
      description: 'Tools and guides for content creators',
      articles: 15
    },
    {
      icon: MessageCircle,
      title: 'Troubleshooting',
      description: 'Common issues and their solutions',
      articles: 9
    }
  ];

  const popularArticles = [
    {
      title: 'How to purchase a digital product',
      category: 'Getting Started',
      views: '2.3K views'
    },
    {
      title: 'Setting up your creator profile',
      category: 'Creator Resources',
      views: '1.8K views'
    },
    {
      title: 'Understanding subscription plans',
      category: 'Billing & Payments',
      views: '3.1K views'
    },
    {
      title: 'Downloading your purchases',
      category: 'Downloads & Access',
      views: '2.7K views'
    },
    {
      title: 'Account security best practices',
      category: 'Account & Security',
      views: '1.9K views'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Help Center
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Find answers to your questions and get the help you need
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <Input
                type="text"
                placeholder="Search for help articles..."
                className="w-full pl-12 pr-4 py-4 text-lg bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-xl shadow-lg focus:ring-2 focus:ring-orange-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <p className="text-lg text-gray-600">
              Find help articles organized by topic
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {helpCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="text-sm text-orange-600 font-medium">
                    {category.articles} articles
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Articles</h2>
            <p className="text-lg text-gray-600">
              Most viewed help articles
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {popularArticles.map((article, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{article.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>{article.category}</span>
                    <span>{article.views}</span>
                  </div>
                </div>
                <HelpCircle className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Our support team is here to help you with any questions or issues.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <MessageCircle className="w-8 h-8 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 text-sm mb-4">Get instant help from our support team</p>
              <Button variant="outline" size="sm" className="w-full">
                Start Chat
              </Button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <HelpCircle className="w-8 h-8 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
              <p className="text-gray-600 text-sm mb-4">Send us an email and we'll respond within 24 hours</p>
              <Button variant="outline" size="sm" className="w-full">
                Send Email
              </Button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <Book className="w-8 h-8 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Community Forum</h3>
              <p className="text-gray-600 text-sm mb-4">Connect with other users and share solutions</p>
              <Button variant="outline" size="sm" className="w-full">
                Visit Forum
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HelpCenter;