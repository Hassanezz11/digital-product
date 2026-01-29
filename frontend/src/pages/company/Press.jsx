import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Calendar, ExternalLink, Download, FileText } from 'lucide-react';
import { Button } from '../../components/ui/button';

const Press = () => {
  const { t } = useTranslation();

  const pressReleases = [
    {
      id: 1,
      title: 'DigitalMarket Launches Revolutionary AI-Powered Learning Platform',
      date: '2026-01-10',
      excerpt: 'New platform combines artificial intelligence with personalized learning paths to enhance educational outcomes.',
      type: 'Press Release'
    },
    {
      id: 2,
      title: 'DigitalMarket Secures $10M Series A Funding',
      date: '2025-12-15',
      excerpt: 'Funding will accelerate expansion of digital marketplace and creator tools platform.',
      type: 'Press Release'
    },
    {
      id: 3,
      title: 'DigitalMarket Partners with Leading Universities for Online Education Initiative',
      date: '2025-11-20',
      excerpt: 'Strategic partnership aims to bridge the gap between traditional education and digital learning.',
      type: 'Press Release'
    }
  ];

  const mediaKit = [
    {
      name: 'Company Logo (PNG)',
      description: 'High-resolution logo files for media use',
      size: '2.3 MB',
      type: 'Download'
    },
    {
      name: 'Brand Guidelines',
      description: 'Complete brand style guide and usage guidelines',
      size: '5.1 MB',
      type: 'Download'
    },
    {
      name: 'Executive Photos',
      description: 'Professional headshots of DigitalMarket executives',
      size: '8.7 MB',
      type: 'Download'
    },
    {
      name: 'Product Screenshots',
      description: 'High-quality screenshots of our platform',
      size: '12.4 MB',
      type: 'Download'
    }
  ];

  const stats = [
    { label: 'Active Users', value: '500K+' },
    { label: 'Digital Products', value: '10K+' },
    { label: 'Countries Served', value: '120+' },
    { label: 'Creator Community', value: '25K+' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Press Center
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            Latest news, press releases, and media resources
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About DigitalMarket</h2>
              <p className="text-lg text-gray-600 mb-6">
                DigitalMarket is the premier destination for digital products, connecting learners and creators
                with high-quality courses, AI tools, templates, and software solutions. Our platform empowers
                creators to monetize their expertise while providing learners with access to world-class educational content.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">{stat.value}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Media Contact</h3>
              <div className="space-y-3">
                <p className="text-gray-600">
                  <strong>Press Inquiries:</strong><br />
                  press@digitalmarket.com
                </p>
                <p className="text-gray-600">
                  <strong>Phone:</strong><br />
                  +212 7 81 99 56 65
                </p>
                <p className="text-gray-600">
                  <strong>Address:</strong><br />
                  Marrakech, Morocco
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Press Releases</h2>
            <p className="text-lg text-gray-600">
              Latest announcements and company news
            </p>
          </div>

          <div className="space-y-6">
            {pressReleases.map((release) => (
              <div key={release.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                        {release.type}
                      </span>
                      <div className="flex items-center space-x-1 text-gray-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(release.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{release.title}</h3>
                    <p className="text-gray-600">{release.excerpt}</p>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <Button variant="outline" className="group">
                      Read Full Release
                      <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Media Kit</h2>
            <p className="text-lg text-gray-600">
              Download logos, photos, and brand assets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaKit.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                      <span className="text-xs text-gray-500">{item.size}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="group">
                    <Download className="w-4 h-4 mr-2 group-hover:translate-y-1 transition-transform" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need More Information?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact our press team for interviews, quotes, or additional resources.
          </p>
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
            Contact Press Team
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Press;