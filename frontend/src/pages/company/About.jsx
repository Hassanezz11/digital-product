import { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { settingsService } from '../../services/settingsService';
import {
  Target,
  Eye,
  Heart,
  Shield,
  Zap,
  Users,
  Award,
  Globe,
  Sparkles,
  Loader2
} from 'lucide-react';

// Mock data - will be fetched from API (site_settings table)
const defaultContent = {
  // Hero Section
  hero_title: 'About DigitalMarket',
  hero_subtitle: 'Empowering creators and learners worldwide',
  hero_description: 'We are a leading digital marketplace connecting creators with millions of learners and professionals seeking to enhance their skills and grow their businesses.',
  hero_image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',

  // Mission & Vision
  mission_title: 'Our Mission',
  mission_description: 'To democratize access to quality digital education and tools, making it possible for anyone, anywhere, to learn new skills and achieve their goals.',
  vision_title: 'Our Vision',
  vision_description: 'A world where knowledge has no boundaries, and every creator can share their expertise with a global audience.',

  // Story
  story_title: 'Our Story',
  story_content: `DigitalMarket was founded in 2024 with a simple idea: make quality digital products accessible to everyone.

What started as a small platform with a handful of courses has grown into a thriving marketplace with thousands of products across multiple categories.

Today, we serve learners and professionals from over 150 countries, helping them acquire new skills, build businesses, and transform their lives.

Our journey is just beginning, and we're excited to have you as part of our community.`,

  // Stats
  stats: [
    { value: '50K+', label: 'Happy Customers' },
    { value: '500+', label: 'Digital Products' },
    { value: '150+', label: 'Countries Served' },
    { value: '4.8', label: 'Average Rating' },
  ],

  // Values
  values: [
    {
      icon: 'Heart',
      title: 'Customer First',
      description: 'Every decision we make starts with our customers in mind.',
    },
    {
      icon: 'Shield',
      title: 'Trust & Security',
      description: 'We protect your data and ensure secure transactions.',
    },
    {
      icon: 'Zap',
      title: 'Innovation',
      description: 'We continuously improve to bring you the best experience.',
    },
    {
      icon: 'Users',
      title: 'Community',
      description: 'We foster a supportive community of learners and creators.',
    },
  ],

  // Team (optional - can be toggled)
  show_team: true,
  team: [
    {
      name: 'Ahmed Hassan',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Sara Mohamed',
      role: 'Head of Product',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Youssef Ali',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Fatima Zahra',
      role: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    },
  ],
};

// Icon mapping for dynamic values
const iconMap = {
  Heart,
  Shield,
  Zap,
  Users,
  Target,
  Eye,
  Award,
  Globe,
};

const About = () => {
  const [content, setContent] = useState(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await settingsService.getAbout();
        console.log('Settings API Response:', response);
        console.log('response.about:', response.about);
        
        // Merge API response with defaults for any missing fields
        const aboutData = response.about || response || {};
        console.log('aboutData:', aboutData);
        console.log('aboutData keys:', Object.keys(aboutData));
        
        if (aboutData && Object.keys(aboutData).length > 0) {
          console.log('Merging with defaults...');
          
          // Map API keys to component keys
          const mappedData = {
            hero_title: aboutData.about_title || aboutData.hero_title,
            story_content: aboutData.about_content || aboutData.story_content,
            mission_description: aboutData.about_mission || aboutData.mission_description,
            vision_description: aboutData.about_vision || aboutData.vision_description,
          };
          
          console.log('Mapped data:', mappedData);
          setContent(prev => ({ ...prev, ...mappedData }));
        } else {
          console.log('No aboutData found, using defaults');
        }
      } catch (error) {
        console.error('Failed to fetch about content:', error);
        // Keep default content on error
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">{content.hero_subtitle}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {content.hero_title}
              </h1>
              <p className="text-lg text-orange-100 leading-relaxed">
                {content.hero_description}
              </p>
            </div>
            <div className="hidden lg:block">
              <img
                src={content.hero_image}
                alt="About DigitalMarket"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {content.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {content.mission_title}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {content.mission_description}
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {content.vision_title}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {content.vision_description}
            </p>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {content.story_title}
            </h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full" />
          </div>
          <div className="prose prose-lg max-w-none text-gray-600">
            {content.story_content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Values
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            These core values guide everything we do at DigitalMarket.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.values.map((value, index) => {
            const Icon = iconMap[value.icon] || Heart;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team Section */}
      {/* {content.show_team && content.team && content.team.length > 0 && (
        <div className="bg-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                The passionate people behind DigitalMarket.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-lg font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-orange-500 text-sm font-medium">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )} */}

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of learners and creators on DigitalMarket today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="/products"
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
            >
              Explore Products
            </a>
            <a
              href="/register"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors"
            >
              Create Account
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
