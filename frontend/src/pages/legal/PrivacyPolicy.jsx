import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Shield, Eye, Lock, Database, Users, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  const sections = [
    { id: 'information-collect', title: 'Information We Collect', icon: Database },
    { id: 'how-we-use', title: 'How We Use Your Information', icon: Eye },
    { id: 'information-sharing', title: 'Information Sharing', icon: Users },
    { id: 'data-security', title: 'Data Security', icon: Shield },
    { id: 'your-rights', title: 'Your Rights', icon: Lock },
    { id: 'contact', title: 'Contact Us', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            Your privacy is important to us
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

      {/* Privacy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-12">

            <div>
              <p className="text-gray-600 mb-8">
                This Privacy Policy describes how DigitalMarket ("we", "us", or "our") collects, uses, and protects
                your personal information when you use our website and services.
              </p>
            </div>

            <div id="information-collect">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Information We Collect</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Personal Information</h3>
                  <p className="text-gray-600 mb-3">We collect personal information that you provide to us, including:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li>Name and contact information (email, phone number)</li>
                    <li>Account credentials (username, password)</li>
                    <li>Billing and payment information</li>
                    <li>Profile information and preferences</li>
                    <li>Communications with our support team</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Usage Information</h3>
                  <p className="text-gray-600 mb-3">We automatically collect certain information when you use our service:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li>IP address and location information</li>
                    <li>Browser type and version</li>
                    <li>Device information and screen resolution</li>
                    <li>Pages visited and time spent on our site</li>
                    <li>Referral sources and click-through data</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Cookies and Tracking</h3>
                  <p className="text-gray-600">
                    We use cookies and similar technologies to enhance your experience, analyze usage patterns,
                    and provide personalized content. You can control cookie settings through your browser.
                  </p>
                </div>
              </div>
            </div>

            <div id="how-we-use">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2. How We Use Your Information</h2>
              <div className="space-y-4">
                <p className="text-gray-600">We use the information we collect for the following purposes:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li><strong>Service Provision:</strong> To create and manage your account, process payments, and deliver purchased products</li>
                  <li><strong>Communication:</strong> To send important updates, respond to inquiries, and provide customer support</li>
                  <li><strong>Personalization:</strong> To customize your experience and recommend relevant products</li>
                  <li><strong>Analytics:</strong> To understand how our service is used and improve our platform</li>
                  <li><strong>Security:</strong> To detect and prevent fraud, abuse, and security incidents</li>
                  <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
                </ul>
              </div>
            </div>

            <div id="information-sharing">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Information Sharing</h2>
              <div className="space-y-4">
                <p className="text-gray-600">We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Service Providers</h3>
                    <p className="text-gray-600">We share information with trusted third-party service providers who help us operate our platform, including payment processors, hosting providers, and analytics services.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Legal Requirements</h3>
                    <p className="text-gray-600">We may disclose information if required by law, court order, or government request, or to protect our rights and safety.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Transfers</h3>
                    <p className="text-gray-600">In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">With Your Consent</h3>
                    <p className="text-gray-600">We may share information with your explicit consent for specific purposes.</p>
                  </div>
                </div>
              </div>
            </div>

            <div id="data-security">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Data Security</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information
                  against unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Secure data storage with regular backups</li>
                  <li>Access controls and authentication requirements</li>
                  <li>Regular security audits and updates</li>
                  <li>Employee training on data protection</li>
                </ul>
                <p>
                  However, no method of transmission over the internet or electronic storage is 100% secure.
                  While we strive to protect your information, we cannot guarantee absolute security.
                </p>
              </div>
            </div>

            <div id="your-rights">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Your Rights</h2>
              <div className="space-y-4">
                <p className="text-gray-600">You have the following rights regarding your personal information:</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Access</h3>
                    <p className="text-gray-600 text-sm">Request a copy of the personal information we hold about you</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Rectification</h3>
                    <p className="text-gray-600 text-sm">Request correction of inaccurate or incomplete information</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Erasure</h3>
                    <p className="text-gray-600 text-sm">Request deletion of your personal information</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Portability</h3>
                    <p className="text-gray-600 text-sm">Request transfer of your data to another service</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Restriction</h3>
                    <p className="text-gray-600 text-sm">Request limitation of how we process your information</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Objection</h3>
                    <p className="text-gray-600 text-sm">Object to processing of your personal information</p>
                  </div>
                </div>

                <p className="text-gray-600 mt-4">
                  To exercise these rights, please contact us using the information provided below.
                  We will respond to your request within 30 days.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Data Retention</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We retain your personal information for as long as necessary to provide our services,
                  comply with legal obligations, resolve disputes, and enforce our agreements.
                </p>
                <p>
                  Account information is retained while your account is active and for a reasonable period
                  thereafter. Purchase records and transaction data are retained for tax and accounting purposes.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">7. International Data Transfers</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Your information may be transferred to and processed in countries other than your own.
                  We ensure that such transfers comply with applicable data protection laws and implement
                  appropriate safeguards.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Children's Privacy</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Our service is not intended for children under 13 years of age. We do not knowingly collect
                  personal information from children under 13. If we become aware that we have collected personal
                  information from a child under 13, we will take steps to delete such information.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Changes to This Policy</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes by
                  posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
                <p>
                  We encourage you to review this Privacy Policy periodically to stay informed about
                  how we protect your information.
                </p>
              </div>
            </div>

            <div id="contact">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Contact Us</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="font-semibold text-gray-900">Data Protection Officer</p>
                      <p className="text-gray-600">privacy@digitalmarket.com</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">General Inquiries</p>
                      <p className="text-gray-600">support@digitalmarket.com</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Phone</p>
                      <p className="text-gray-600">+212 7 81 99 56 65</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">Marrakech, Morocco</p>
                    </div>
                  </div>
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

export default PrivacyPolicy;