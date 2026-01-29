import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { Users, DollarSign, TrendingUp, Share2, Gift, Target, Award, Zap } from 'lucide-react';
import { Button } from '../../components/ui/button';

const AffiliateProgram = () => {
  const { t } = useTranslation();

  const benefits = [
    {
      icon: DollarSign,
      title: 'Earn Commission',
      description: 'Get 20% commission on every sale made through your referral link'
    },
    {
      icon: Users,
      title: 'Unlimited Referrals',
      description: 'No limits on how many people you can refer or how much you can earn'
    },
    {
      icon: TrendingUp,
      title: 'Track Performance',
      description: 'Real-time dashboard to monitor your referrals and earnings'
    },
    {
      icon: Gift,
      title: 'Bonus Rewards',
      description: 'Additional bonuses for top performers and milestone achievements'
    }
  ];

  const commissionStructure = [
    {
      tier: 'Standard',
      commission: '20%',
      requirement: 'All affiliates',
      bonus: 'None'
    },
    {
      tier: 'Gold',
      commission: '25%',
      requirement: '50+ referrals per month',
      bonus: '$50 monthly bonus'
    },
    {
      tier: 'Platinum',
      commission: '30%',
      requirement: '200+ referrals per month',
      bonus: '$200 monthly bonus + dedicated support'
    }
  ];

  const howItWorks = [
    {
      step: 1,
      icon: Users,
      title: 'Join the Program',
      description: 'Sign up for our affiliate program and get your unique referral link'
    },
    {
      step: 2,
      icon: Share2,
      title: 'Share Your Link',
      description: 'Promote DigitalMarket products using your personalized affiliate link'
    },
    {
      step: 3,
      icon: Target,
      title: 'Earn Commissions',
      description: 'Get paid for every successful referral and sale through your link'
    },
    {
      step: 4,
      icon: Award,
      title: 'Get Rewarded',
      description: 'Unlock higher commission rates and bonuses as you grow'
    }
  ];

  const marketingTools = [
    'Custom affiliate links',
    'Banner ads and graphics',
    'Email templates',
    'Social media content',
    'Product review samples',
    'Performance tracking dashboard'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Affiliate Program
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Earn money by promoting DigitalMarket products. Share the platform you love and get rewarded.
            </p>
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              <Users className="w-5 h-5 mr-2" />
              Join Affiliate Program
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Join Our Affiliate Program?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Become part of our growing affiliate community and earn passive income by promoting high-quality digital products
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

      {/* Commission Structure */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Commission Structure</h2>
            <p className="text-lg text-gray-600">
              Earn more as you grow your referral network
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {commissionStructure.map((tier, index) => (
              <div key={index} className={`p-8 rounded-xl border-2 ${index === 1 ? 'border-orange-300 bg-orange-50' : index === 2 ? 'border-yellow-300 bg-yellow-50' : 'border-gray-200 bg-gray-50'}`}>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.tier}</h3>
                  <div className="text-4xl font-bold text-orange-600 mb-1">{tier.commission}</div>
                  <p className="text-sm text-gray-600">Commission Rate</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Requirements:</p>
                    <p className="text-sm text-gray-600">{tier.requirement}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Bonus:</p>
                    <p className="text-sm text-gray-600">{tier.bonus}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">
              Start earning in just four simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-lg font-bold text-orange-600 mb-2">Step {step.step}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Marketing Tools */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Marketing Tools & Resources</h2>
            <p className="text-lg text-gray-600">
              Everything you need to successfully promote DigitalMarket products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {marketingTools.map((tool, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
                <Zap className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600">
              See how our affiliates are earning and growing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sarah M.</h3>
                <p className="text-gray-600 mb-4">"I've earned over $5,000 in commissions this year by sharing DigitalMarket products with my audience."</p>
                <div className="text-sm text-gray-500">Content Creator</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Mike R.</h3>
                <p className="text-gray-600 mb-4">"The affiliate program helped me build a side income stream while growing my online presence."</p>
                <div className="text-sm text-gray-500">Marketing Consultant</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Emma L.</h3>
                <p className="text-gray-600 mb-4">"Being a Platinum affiliate has been incredible. The support and bonuses are amazing."</p>
                <div className="text-sm text-gray-500">Business Coach</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of affiliates who are already earning commissions with DigitalMarket.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Apply for Affiliate Program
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

export default AffiliateProgram;