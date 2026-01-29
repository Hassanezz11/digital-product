import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Package, DollarSign, TrendingUp, Users, Star, Plus, BarChart3, Settings, FileText } from 'lucide-react';
import { Button } from '../../components/ui/button';

const CreatorDashboard = () => {
  const { t } = useTranslation();

  const stats = [
    {
      icon: DollarSign,
      title: 'Total Earnings',
      value: '$2,847.50',
      change: '+12.5%',
      changeType: 'positive'
    },
    {
      icon: Package,
      title: 'Products Sold',
      value: '156',
      change: '+8.2%',
      changeType: 'positive'
    },
    {
      icon: Users,
      title: 'Total Customers',
      value: '89',
      change: '+15.3%',
      changeType: 'positive'
    },
    {
      icon: Star,
      title: 'Average Rating',
      value: '4.8',
      change: '+0.2',
      changeType: 'positive'
    }
  ];

  const recentSales = [
    {
      id: 1,
      product: 'Complete Web Development Course',
      customer: 'John Doe',
      amount: '$49.00',
      date: '2026-01-25',
      status: 'completed'
    },
    {
      id: 2,
      product: 'React Templates Bundle',
      customer: 'Jane Smith',
      amount: '$29.00',
      date: '2026-01-24',
      status: 'completed'
    },
    {
      id: 3,
      product: 'UI/UX Design Guide',
      customer: 'Mike Johnson',
      amount: '$39.00',
      date: '2026-01-24',
      status: 'completed'
    }
  ];

  const topProducts = [
    {
      name: 'Complete Web Development Course',
      sales: 45,
      revenue: '$2,205.00',
      rating: 4.9
    },
    {
      name: 'React Templates Bundle',
      sales: 32,
      revenue: '$928.00',
      rating: 4.7
    },
    {
      name: 'UI/UX Design Guide',
      sales: 28,
      revenue: '$1,092.00',
      rating: 4.8
    }
  ];

  const quickActions = [
    {
      icon: Plus,
      title: 'Add New Product',
      description: 'Create and upload a new digital product'
    },
    {
      icon: BarChart3,
      title: 'View Analytics',
      description: 'Detailed sales and performance metrics'
    },
    {
      icon: Users,
      title: 'Manage Customers',
      description: 'View customer reviews and feedback'
    },
    {
      icon: Settings,
      title: 'Account Settings',
      description: 'Update your profile and preferences'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Creator Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back! Here's your performance overview.</p>
            </div>
            <Button className="bg-orange-500 hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-2" />
              Add New Product
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                      <p className={`text-sm mt-1 ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change} from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column - Recent Sales & Quick Actions */}
            <div className="lg:col-span-2 space-y-8">

              {/* Recent Sales */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Sales</h2>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
                <div className="space-y-4">
                  {recentSales.map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{sale.product}</p>
                        <p className="text-sm text-gray-600">by {sale.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{sale.amount}</p>
                        <p className="text-sm text-gray-500">{sale.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-orange-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{action.title}</h3>
                            <p className="text-sm text-gray-600">{action.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column - Top Products */}
            <div className="space-y-8">

              {/* Top Products */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Products</h2>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={index} className="p-4 border border-gray-100 rounded-lg">
                      <h3 className="font-medium text-gray-900 mb-2">{product.name}</h3>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{product.sales} sales</span>
                        <span className="font-medium text-gray-900">{product.revenue}</span>
                      </div>
                      <div className="flex items-center mt-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Chart Placeholder */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Revenue Overview</h2>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Revenue chart will be displayed here</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Creator Resources</h2>
            <p className="text-lg text-gray-600">
              Tools and guides to help you succeed as a creator
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <FileText className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Creator Guide</h3>
              <p className="text-gray-600 mb-4">Complete guide to getting started and growing your sales</p>
              <Button variant="outline">Read Guide</Button>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <TrendingUp className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Marketing Tips</h3>
              <p className="text-gray-600 mb-4">Strategies to promote your products and reach more customers</p>
              <Button variant="outline">View Tips</Button>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <Users className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Community</h3>
              <p className="text-gray-600 mb-4">Connect with other creators and share your experiences</p>
              <Button variant="outline">Join Community</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CreatorDashboard;