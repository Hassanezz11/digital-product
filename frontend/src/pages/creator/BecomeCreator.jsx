import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { UserPlus, DollarSign, Users, TrendingUp, CheckCircle, Star, BookOpen, Palette, Code, Music } from 'lucide-react';
import { Button } from '../../components/ui/button';

const BecomeCreator = () => {
  const { t } = useTranslation();

  const benefits = [
    {
      icon: DollarSign,
      title: 'Earn Money',
      description: 'Turn your skills into income. Keep 85% of every sale after platform fees.'
    },
    {
      icon: Users,
      title: 'Build Your Audience',
      description: 'Connect with thousands of learners and professionals worldwide.'
    },
    {
      icon: TrendingUp,
      title: 'Scale Your Business',
      description: 'Create once, sell forever. Passive income from digital products.'
    },
    {
      icon: Star,
      title: 'Build Your Brand',
      description: 'Establish yourself as an expert in your field and grow your reputation.'
    }
  ];

  const requirements = [
    'Be 18 years or older',
    'Have expertise in your chosen field',
    'Create high-quality, original content',
    'Follow our creator guidelines and terms',
    'Maintain good standing with buyers'
  ];

  const productTypes = [
    {
      icon: BookOpen,
      title: 'Online Courses',
      description: 'Teach skills and share knowledge through comprehensive video courses'
    },
    {
      icon: Code,
      title: 'Templates & Tools',
      description: 'Create reusable templates, plugins, and productivity tools'
    },
    {
      icon: Palette,
      title: 'Design Assets',
      description: 'Graphics, illustrations, mockups, and design resources'
    },
    {
      icon: Music,
      title: 'Audio & Music',
      description: 'Sound effects, music tracks, and audio production resources'
    }
  ];

  const steps = [
    {
      step: 1,
      title: 'Apply to Become a Creator',
      description: 'Fill out our creator application form with your background and expertise.'
    },
    {
      step: 2,
      title: 'Get Approved',
      description: 'Our team reviews your application and approves qualified creators.'
    },
    {
      step: 3,
      title: 'Set Up Your Profile',
      description: 'Create your creator profile and customize your storefront.'
    },
    {
      step: 4,
      title: 'Create & Upload Products',
      description: 'Build your digital products and upload them to our platform.'
    },
    {
      step: 5,
      title: 'Start Selling',
      description: 'Promote your products and start earning from your sales.'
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
              Become a Creator
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Share your knowledge and skills with the world. Turn your expertise into income.
            </p>
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              <UserPlus className="w-5 h-5 mr-2" />
              Apply Now
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Become a Creator?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Join thousands of creators who are building successful businesses on our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Can You Create?</h2>
            <p className="text-lg text-gray-600">
              Choose from a variety of digital product types
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {productTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <div key={index} className="text-center p-6 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all">
                  <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{type.title}</h3>
                  <p className="text-gray-600">{type.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">
              Get started in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Creator Requirements</h2>
            <p className="text-lg text-gray-600">
              What we look for in our creators
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requirements.map((requirement, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{requirement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Earnings Calculator */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Earnings Calculator</h2>
            <p className="text-lg text-gray-600 mb-8">
              See how much you could earn as a creator
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-2">$49</div>
                <div className="text-gray-600">Product Price</div>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-2">15%</div>
                <div className="text-gray-600">Platform Fee</div>
              </div>
              <div className="p-6 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">$41.65</div>
                <div className="text-gray-600">You Earn</div>
              </div>
            </div>

            <p className="text-sm text-gray-500">
              Example: For a $49 product, you keep $41.65 after our 15% platform fee
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Creator Journey?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our community of successful creators and start building your digital business today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Apply to Become a Creator
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BecomeCreator;