import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { BookOpen, Video, FileText, Users, Download, ExternalLink, Search, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const Resources = () => {
  const { t } = useTranslation();

  const resourceCategories = [
    { name: 'All', count: 24 },
    { name: 'Getting Started', count: 6 },
    { name: 'Product Creation', count: 8 },
    { name: 'Marketing', count: 5 },
    { name: 'Legal', count: 3 },
    { name: 'Tools & Templates', count: 2 }
  ];

  const resources = [
    {
      id: 1,
      title: 'Complete Creator Guide',
      description: 'Everything you need to know about becoming a successful creator on DigitalMarket.',
      type: 'Guide',
      category: 'Getting Started',
      format: 'PDF',
      downloadCount: 1250,
      icon: BookOpen
    },
    {
      id: 2,
      title: 'Product Creation Masterclass',
      description: 'Learn how to create high-quality digital products that sell.',
      type: 'Video Course',
      category: 'Product Creation',
      format: 'Video',
      duration: '2h 15m',
      icon: Video
    },
    {
      id: 3,
      title: 'Marketing Templates Bundle',
      description: 'Ready-to-use templates for social media, email marketing, and product promotion.',
      type: 'Templates',
      category: 'Tools & Templates',
      format: 'ZIP',
      downloadCount: 890,
      icon: FileText
    },
    {
      id: 4,
      title: 'Pricing Your Digital Products',
      description: 'Strategies and best practices for pricing your digital products effectively.',
      type: 'Article',
      category: 'Product Creation',
      format: 'Web',
      readTime: '8 min',
      icon: FileText
    },
    {
      id: 5,
      title: 'Legal Guide for Creators',
      description: 'Understanding copyrights, licenses, and legal requirements for digital products.',
      type: 'Guide',
      category: 'Legal',
      format: 'PDF',
      downloadCount: 567,
      icon: BookOpen
    },
    {
      id: 6,
      title: 'Community Guidelines',
      description: 'Rules and best practices for participating in the DigitalMarket community.',
      type: 'Guidelines',
      category: 'Getting Started',
      format: 'Web',
      readTime: '5 min',
      icon: Users
    }
  ];

  const webinars = [
    {
      title: 'Building a Successful Creator Business',
      speaker: 'Sarah Johnson',
      date: '2026-02-15',
      duration: '60 min',
      registered: 234
    },
    {
      title: 'Advanced Marketing Strategies',
      speaker: 'Mike Chen',
      date: '2026-02-22',
      duration: '45 min',
      registered: 189
    },
    {
      title: 'Product Launch Success Stories',
      speaker: 'Emma Davis',
      date: '2026-03-01',
      duration: '75 min',
      registered: 312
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
              Creator Resources
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Everything you need to succeed as a digital creator
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <Input
                type="text"
                placeholder="Search resources..."
                className="w-full pl-12 pr-4 py-4 text-lg bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {resourceCategories.map((category) => (
              <button
                key={category.name}
                className="px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center space-x-2"
              >
                <span>{category.name}</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">
                          {resource.category}
                        </span>
                        <span className="text-sm text-gray-500">{resource.type}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{resource.description}</p>

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{resource.format}</span>
                        {resource.downloadCount && (
                          <span>{resource.downloadCount} downloads</span>
                        )}
                        {resource.readTime && (
                          <span>{resource.readTime} read</span>
                        )}
                        {resource.duration && (
                          <span>{resource.duration}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button className="w-full group" variant="outline">
                    {resource.format === 'Web' ? 'Read Now' : 'Download'}
                    {resource.format !== 'Web' && <Download className="w-4 h-4 ml-2 group-hover:translate-y-1 transition-transform" />}
                    {resource.format === 'Web' && <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Webinars */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Webinars</h2>
            <p className="text-lg text-gray-600">
              Join live sessions with industry experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {webinars.map((webinar, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-orange-300 transition-colors">
                <div className="flex items-center space-x-3 mb-4">
                  <Video className="w-8 h-8 text-orange-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{webinar.title}</h3>
                    <p className="text-sm text-gray-600">by {webinar.speaker}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{new Date(webinar.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{webinar.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Registered:</span>
                    <span className="font-medium">{webinar.registered} people</span>
                  </div>
                </div>

                <Button className="w-full">Register Now</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Need More Help?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Contact Support
            </Button>
            <Button size="lg" variant="outline">
              Visit Help Center
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Resources;