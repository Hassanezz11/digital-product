import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CreditCard,
  Shield,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import api from '../../services/api';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterLoading(true);
    setNewsletterMessage('');
    setNewsletterError('');

    try {
      const response = await api.post('/newsletter/subscribe', { email: newsletterEmail });
      setNewsletterMessage(response.data.message);
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterError(err.response?.data?.message || 'Failed to subscribe. Please try again.');
    } finally {
      setNewsletterLoading(false);
    }
  };

  const footerLinks = {
    products: [
      { name: 'Online Courses', href: '/products?type=course' },
      { name: 'AI Agents', href: '/products?type=ai_agent' },
      { name: 'Templates', href: '/products?type=template' },
      { name: 'E-Books', href: '/products?type=ebook' },
      { name: 'Software', href: '/products?type=software' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      // { name: 'Careers', href: '/careers' },
      { name: 'Blog', href: '/blog' },
      // { name: 'Press', href: '/press' },
      { name: 'Contact', href: '/contact' },
    ],
    support: [
      // { name: 'Help Center', href: '/help' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Refund Policy', href: '/refund-policy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
    ],
    // creators: [
    //   { name: 'Become a Creator', href: '/become-creator' },
    //   { name: 'Creator Dashboard', href: '/creator/dashboard' },
    //   { name: 'Affiliate Program', href: '/affiliate' },
    //   { name: 'Resources', href: '/resources' },
    // ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
    // { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-gray-400">
                Get the latest products, deals, and learning resources delivered to your inbox.
              </p>
            </div>
            <div className="w-full lg:w-auto">
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full sm:w-80 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-orange-500"
                />
                <Button
                  type="submit"
                  disabled={newsletterLoading}
                  className="bg-orange-500 hover:bg-orange-600 text-white whitespace-nowrap"
                >
                  {newsletterLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
              {newsletterMessage && (
                <div className="flex items-center space-x-2 mt-3 text-green-400 text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>{newsletterMessage}</span>
                </div>
              )}
              {newsletterError && (
                <p className="mt-3 text-red-400 text-sm">{newsletterError}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-xl font-bold text-white">
                Digital<span className="text-orange-500">Market</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your premier destination for digital products. We connect learners
              and creators with high-quality courses, AI tools, templates, and more.
            </p>
            <div className="space-y-3">
              <a href="mailto:hhs192021@gmail.com" className="flex items-center space-x-3 text-gray-400 hover:text-orange-500 transition-colors">
                <Mail className="w-5 h-5" />
                <span>hhs192021@gmail.com</span>
              </a>
              <a href="tel:+212781995665" className="flex items-center space-x-3 text-gray-400 hover:text-orange-500 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+212 7 81 99 56 65</span>
              </a>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Marrakech, Morocco</span>
              </div>
            </div>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Creators Links */}
          {/* <div>
            <h4 className="text-white font-semibold mb-6">For Creators</h4>
            <ul className="space-y-3">
              {footerLinks.creators.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}
        </div>

        {/* Social Links */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all duration-300"
                    title={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-gray-400">
                <Shield className="w-5 h-5 text-green-500" />
                <span className="text-sm">Secure Checkout</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <CreditCard className="w-5 h-5 text-blue-500" />
                <span className="text-sm">CMI & PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} DigitalMarket. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/terms" className="text-gray-500 hover:text-orange-500 transition-colors">
                Terms
              </Link>
              <Link to="/privacy" className="text-gray-500 hover:text-orange-500 transition-colors">
                Privacy
              </Link>
              {/* <Link to="/cookies" className="text-gray-500 hover:text-orange-500 transition-colors">
                Cookies
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
