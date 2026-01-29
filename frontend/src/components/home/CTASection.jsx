import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowRight, Rocket, CheckCircle } from 'lucide-react';

const CTASection = () => {
  const benefits = [
    'Access to 500+ premium products',
    'Exclusive discounts and deals',
    'Early access to new releases',
    'Free courses for members',
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 p-8 md:p-16">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-400/30 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
                <Rocket className="w-4 h-4" />
                <span className="text-sm font-medium">Start Your Journey Today</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to Transform <br className="hidden sm:block" />
                Your Skills?
              </h2>

              <p className="text-lg text-orange-100 mb-8 max-w-xl">
                Join thousands of learners and creators who are already using
                DigitalMarket to achieve their goals. Start your journey today!
              </p>

              {/* Benefits List */}
              <ul className="space-y-3 mb-8">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center space-x-3 text-white">
                    <CheckCircle className="w-5 h-5 text-orange-200 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white text-orange-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold"
                  >
                    Browse Products
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Decorative Card */}
            <div className="hidden lg:block flex-shrink-0">
              <div className="relative">
                {/* Floating Cards */}
                <div className="absolute -top-8 -left-8 w-48 bg-white rounded-xl shadow-2xl p-4 transform -rotate-6 animate-pulse">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Course Completed!</div>
                      <div className="text-xs text-gray-500">Web Development</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-8 -right-8 w-52 bg-white rounded-xl shadow-2xl p-4 transform rotate-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Rocket className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">New AI Agent!</div>
                      <div className="text-xs text-gray-500">Just released</div>
                    </div>
                  </div>
                </div>

                {/* Main Card */}
                <div className="w-72 bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="w-full h-32 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl mb-4 flex items-center justify-center">
                    <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center">
                      <span className="text-3xl">🚀</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">Premium Membership</h4>
                  <p className="text-sm text-gray-500 mb-4">Unlock all features and content</p>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-bold text-orange-500">299 MAD</span>
                    <span className="text-gray-400">/month</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
