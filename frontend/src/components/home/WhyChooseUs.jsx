import {
  Shield,
  Zap,
  Clock,
  HeadphonesIcon,
  Download,
  RefreshCcw,
  Award,
  CreditCard
} from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your transactions are protected with bank-level encryption and CMI payment gateway.',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: Zap,
    title: 'Instant Access',
    description: 'Get immediate access to your purchased products. No waiting, start learning now.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Clock,
    title: 'Lifetime Access',
    description: 'Once purchased, access your products forever. Learn at your own pace.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Our dedicated team is always here to help you with any questions or issues.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Download,
    title: 'Downloadable Content',
    description: 'Download resources and work offline. Your content is always available.',
    color: 'text-teal-500',
    bgColor: 'bg-teal-50',
  },
  {
    icon: RefreshCcw,
    title: 'Regular Updates',
    description: 'All products are constantly updated with the latest content and features.',
    color: 'text-pink-500',
    bgColor: 'bg-pink-50',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    description: 'Every product is vetted by our team to ensure the highest quality standards.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
  },
  {
    icon: CreditCard,
    title: 'Flexible Payments',
    description: 'Pay with credit card, PayPal, or local payment methods. Easy and convenient.',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            Why DigitalMarket?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The Best Place for Digital Products
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their digital product needs.
            Here's what makes us different.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative text-center p-6 rounded-2xl bg-white border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300"
              >
                {/* Decorative Circle */}
                <div className={`absolute inset-0 ${feature.bgColor} opacity-0 group-hover:opacity-50 rounded-2xl transition-opacity duration-300`} />

                {/* Icon */}
                <div className={`relative mx-auto w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>

                {/* Content */}
                <h3 className="relative font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="relative text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">10K+</div>
              <div className="text-orange-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-orange-100">Digital Products</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
              <div className="text-orange-100">Expert Creators</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">4.9</div>
              <div className="text-orange-100">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
