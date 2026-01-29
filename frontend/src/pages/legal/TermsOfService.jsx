import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { FileText, Users, Shield, CreditCard, AlertTriangle } from 'lucide-react';

const TermsOfService = () => {
  const { t } = useTranslation();

  const sections = [
    { id: 'acceptance', title: 'Acceptance of Terms', icon: FileText },
    { id: 'description', title: 'Service Description', icon: Users },
    { id: 'user-conduct', title: 'User Conduct', icon: Shield },
    { id: 'payments', title: 'Payments and Billing', icon: CreditCard },
    { id: 'intellectual-property', title: 'Intellectual Property', icon: AlertTriangle }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Terms of Service
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            Please read these terms carefully before using our service
          </p>
          <p className="text-sm text-orange-200">
            Last updated: January 26, 2026
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Table of Contents</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-orange-600" />
                    <span className="text-gray-700">{section.title}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-12">

            <div id="acceptance">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Acceptance of Terms</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  By accessing and using DigitalMarket ("the Service"), you accept and agree to be bound by the terms
                  and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
                <p>
                  These Terms of Service ("Terms") govern your use of our website and services. By using our Service,
                  you agree to these Terms. If you disagree with any part of these terms, you may not access the Service.
                </p>
              </div>
            </div>

            <div id="description">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Service Description</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  DigitalMarket is an online marketplace that connects creators of digital products with customers.
                  Our platform allows:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Purchase and download of digital products (courses, templates, software, etc.)</li>
                  <li>Creation and sale of digital products by approved creators</li>
                  <li>Access to educational content and learning resources</li>
                  <li>Community features and user interactions</li>
                </ul>
                <p>
                  We reserve the right to modify or discontinue any service at any time without notice.
                </p>
              </div>
            </div>

            <div id="user-conduct">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">3. User Conduct</h2>
              <div className="space-y-4 text-gray-600">
                <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Upload malicious code or harmful content</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Use the service for any fraudulent or illegal activities</li>
                  <li>Share account credentials or allow unauthorized access</li>
                </ul>
                <p>
                  We reserve the right to suspend or terminate accounts that violate these guidelines.
                </p>
              </div>
            </div>

            <div id="payments">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Payments and Billing</h2>
              <div className="space-y-4 text-gray-600">
                <h3 className="text-lg font-semibold text-gray-900">Payment Terms</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>All payments are processed securely through our payment partners</li>
                  <li>Prices are listed in USD unless otherwise specified</li>
                  <li>You are responsible for all applicable taxes</li>
                  <li>Digital products are non-refundable except as specified in our Refund Policy</li>
                </ul>

                <h3 className="text-lg font-semibold text-gray-900 mt-6">Creator Payments</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Creators receive 85% of each sale after platform fees</li>
                  <li>Payments are processed monthly for balances over $50</li>
                  <li>Payment methods include PayPal, bank transfer, and other options</li>
                </ul>
              </div>
            </div>

            <div id="intellectual-property">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Intellectual Property</h2>
              <div className="space-y-4 text-gray-600">
                <h3 className="text-lg font-semibold text-gray-900">Our Content</h3>
                <p>
                  The Service and its original content, features, and functionality are and will remain the exclusive
                  property of DigitalMarket and its licensors. The Service is protected by copyright, trademark, and
                  other laws.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mt-6">User Content</h3>
                <p>
                  By uploading content to our platform, you grant us a non-exclusive, royalty-free, worldwide license
                  to use, display, and distribute your content in connection with the Service.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mt-6">Digital Products</h3>
                <p>
                  Purchased digital products are licensed to you for personal use only. You may not redistribute,
                  resell, or share purchased products without explicit permission from the creator.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Privacy Policy</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your use of
                  the Service, to understand our practices.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Disclaimers</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  The Service is provided on an "as is" and "as available" basis. We make no representations or
                  warranties of any kind, express or implied, as to the operation of the Service or the information,
                  content, or materials included therein.
                </p>
                <p>
                  We do not warrant that the Service will be uninterrupted or error-free, and we will not be liable
                  for any interruptions or errors.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Limitation of Liability</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  In no event shall DigitalMarket, its directors, employees, or agents be liable for any indirect,
                  incidental, special, consequential, or punitive damages, including without limitation, loss of
                  profits, data, use, goodwill, or other intangible losses.
                </p>
                <p>
                  Our total liability shall not exceed the amount paid by you for the specific product or service
                  in question.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Termination</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We may terminate or suspend your account immediately, without prior notice or liability, for any
                  reason whatsoever, including without limitation if you breach the Terms.
                </p>
                <p>
                  Upon termination, your right to use the Service will cease immediately.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Changes to Terms</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time.
                  If a revision is material, we will try to provide at least 30 days notice prior to any new terms
                  taking effect.
                </p>
                <p>
                  By continuing to access or use our Service after those revisions become effective, you agree
                  to be bound by the revised terms.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">11. Contact Information</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Email:</strong> legal@digitalmarket.com</p>
                  <p><strong>Address:</strong> Marrakech, Morocco</p>
                  <p><strong>Phone:</strong> +212 7 81 99 56 65</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;