import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Shield, Clock, CreditCard, MessageCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';

const RefundPolicy = () => {
  const { t } = useTranslation();

  const refundProcess = [
    {
      step: 1,
      title: 'Contact Support',
      description: 'Reach out to our support team within 30 days of purchase',
      icon: MessageCircle
    },
    {
      step: 2,
      title: 'Provide Details',
      description: 'Explain your reason for the refund request',
      icon: CreditCard
    },
    {
      step: 3,
      title: 'Review Process',
      description: 'Our team reviews your request within 2-3 business days',
      icon: Clock
    },
    {
      step: 4,
      title: 'Refund Issued',
      description: 'If approved, refund is processed to your original payment method',
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Refund Policy
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            Your satisfaction is our priority
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8">
            <div className="text-center mb-8">
              <Shield className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">30-Day Money-Back Guarantee</h2>
              <p className="text-lg text-gray-600">
                We're confident in the quality of our digital products. If you're not satisfied, get your money back.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {refundProcess.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.step} className="text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="text-sm text-gray-500 mb-1">Step {step.step}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Eligibility for Refunds</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-gray-600">Refunds are available within 30 days of purchase</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-gray-600">Product must be unused or minimally used</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-gray-600">Technical issues preventing product usage</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-gray-600">Product significantly different from description</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-gray-600">Refunds are not available after 30 days</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-gray-600">No refunds for change of mind or buyer's remorse</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Request a Refund</h2>
              <div className="space-y-4">
                <p className="text-gray-600">
                  To request a refund, please contact our support team with the following information:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Order number or transaction ID</li>
                  <li>Reason for the refund request</li>
                  <li>Date of purchase</li>
                  <li>Any relevant screenshots or details</li>
                </ul>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 font-medium">Contact Information:</p>
                  <p className="text-gray-600">Email: support@digitalmarket.com</p>
                  <p className="text-gray-600">Response time: Within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Processing Time</h2>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Once your refund request is approved:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Credit/Debit Cards</h3>
                    <p className="text-gray-600">3-5 business days to appear on your statement</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">PayPal</h3>
                    <p className="text-gray-600">1-3 business days to reflect in your account</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Subscription Cancellations</h2>
              <div className="space-y-4">
                <p className="text-gray-600">
                  For subscription-based products or services:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Cancellations take effect at the end of the current billing period</li>
                  <li>No refunds for partial billing periods</li>
                  <li>You retain access until the end of the paid period</li>
                  <li>Cancel anytime from your account settings</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help with a Refund?</h2>
            <p className="text-gray-600 mb-6">
              Our support team is here to help you through the process.
            </p>
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Contact Support
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RefundPolicy;