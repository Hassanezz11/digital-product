import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Cookie, Settings, Shield, BarChart3, Users } from 'lucide-react';
import { Button } from '../../components/ui/button';

const Cookies = () => {
  const { t } = useTranslation();

  const cookieTypes = [
    {
      icon: Shield,
      title: 'Essential Cookies',
      description: 'Required for the website to function properly',
      purpose: 'Authentication, security, and basic functionality',
      duration: 'Session or persistent (varies)',
      required: true
    },
    {
      icon: BarChart3,
      title: 'Analytics Cookies',
      description: 'Help us understand how visitors use our website',
      purpose: 'Website analytics and performance monitoring',
      duration: 'Up to 2 years',
      required: false
    },
    {
      icon: Users,
      title: 'Functional Cookies',
      description: 'Enhance your experience on our website',
      purpose: 'Remember preferences and personalize content',
      duration: 'Up to 1 year',
      required: false
    },
    {
      icon: Settings,
      title: 'Marketing Cookies',
      description: 'Used to deliver relevant advertisements',
      purpose: 'Targeted advertising and campaign measurement',
      duration: 'Up to 1 year',
      required: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Cookie Policy
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            How we use cookies to improve your experience
          </p>
          <p className="text-sm text-orange-200">
            Last updated: January 26, 2026
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-8">
              <Cookie className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What Are Cookies?</h2>
            </div>
            <div className="space-y-4 text-gray-600">
              <p>
                Cookies are small text files that are stored on your device when you visit our website.
                They help us provide you with a better browsing experience by remembering your preferences
                and understanding how you use our site.
              </p>
              <p>
                This Cookie Policy explains what cookies are, how we use them, and how you can control
                your cookie preferences. By using our website, you consent to the use of cookies in
                accordance with this policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cookie Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Types of Cookies We Use</h2>
            <p className="text-lg text-gray-600">
              We use different types of cookies for various purposes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cookieTypes.map((cookie, index) => {
              const Icon = cookie.icon;
              return (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{cookie.title}</h3>
                        {cookie.required && (
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{cookie.description}</p>
                      <div className="space-y-1 text-sm text-gray-500">
                        <p><strong>Purpose:</strong> {cookie.purpose}</p>
                        <p><strong>Duration:</strong> {cookie.duration}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cookie Management */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Managing Your Cookie Preferences</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Browser Settings</h3>
                  <p className="text-gray-600 mb-3">
                    You can control and delete cookies through your browser settings. Here are links to
                    instructions for popular browsers:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li><a href="https://support.google.com/chrome/answer/95647" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
                    <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
                    <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">Safari</a></li>
                    <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Opt-out Options</h3>
                  <p className="text-gray-600 mb-3">
                    For analytics and marketing cookies, you can also opt out through these services:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li><a href="https://tools.google.com/dlpage/gaoptout" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out</a></li>
                    <li><a href="https://www.facebook.com/ads/preferences" className="text-orange-600 hover:underline" target="_blank" rel="noopener noreferrer">Facebook Advertising Preferences</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Third-Party Cookies</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Some cookies on our website are set by third-party services that appear on our pages.
                  We have no control over these cookies, and they are subject to the respective third
                  party's privacy policy.
                </p>
                <p>
                  These third parties may include:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Payment processors (Stripe, PayPal)</li>
                  <li>Analytics providers (Google Analytics)</li>
                  <li>Social media platforms (Facebook, Twitter)</li>
                  <li>Customer support tools (Intercom, Zendesk)</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Updates to This Policy</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices
                  or for other operational, legal, or regulatory reasons.
                </p>
                <p>
                  We will notify you of any material changes by posting the updated policy on this page
                  and updating the "Last updated" date at the top of this page.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  If you have any questions about our use of cookies or this Cookie Policy, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Email:</strong> privacy@digitalmarket.com</p>
                  <p><strong>Subject:</strong> Cookie Policy Inquiry</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cookie Settings CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Manage Your Cookie Preferences</h2>
          <p className="text-xl text-gray-300 mb-8">
            Take control of your cookie settings and privacy preferences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Cookie Settings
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

export default Cookies;