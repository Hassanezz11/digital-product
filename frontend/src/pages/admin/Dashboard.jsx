import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';
import StatCard from '../../components/admin/StatCard';
import StatusBadge from '../../components/admin/StatusBadge';
import { orderService } from '../../services/orderService';
import { userService } from '../../services/userService';
import { contactService } from '../../services/contactService';
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  Star,
  MessageSquare,
  Loader2,
  ArrowRight
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [orderStats, userStats, messageStats, ordersRes] = await Promise.all([
        orderService.getStatistics(),
        userService.getStatistics(),
        contactService.getStatistics(),
        orderService.adminGetAll({ per_page: 5 }),
      ]);

      setStats({
        revenue: orderStats.total_revenue || 0,
        totalOrders: orderStats.total_orders || 0,
        completedOrders: orderStats.completed_orders || 0,
        totalUsers: userStats.total_users || 0,
        newUsersToday: userStats.new_users_today || 0,
        pendingMessages: messageStats.pending || 0,
      });

      setRecentOrders(ordersRes.data || []);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(price || 0);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Overview of your store performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard title="Revenue" value={formatPrice(stats?.revenue)} icon={DollarSign} color="green" />
          <StatCard title="Orders" value={stats?.totalOrders} icon={ShoppingBag} color="blue" />
          <StatCard title="Completed" value={stats?.completedOrders} icon={Package} color="green" />
          <StatCard title="Users" value={stats?.totalUsers} icon={Users} color="purple" />
          <StatCard title="New Today" value={stats?.newUsersToday} icon={Star} color="orange" />
          <StatCard title="Unread Msgs" value={stats?.pendingMessages} icon={MessageSquare} color="red" />
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm text-orange-500 hover:text-orange-600 flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Order #</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">No orders yet</td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">
                        <Link to={`/admin/orders/${order.order_number}`} className="text-orange-500 hover:text-orange-600 font-medium">
                          #{order.order_number}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{order.user?.name || 'N/A'}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{formatPrice(order.final_amount)}</td>
                      <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                      <td className="px-4 py-3 text-sm text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
