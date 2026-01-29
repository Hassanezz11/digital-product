import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import {
  LayoutDashboard,
  Package,
  Heart,
  ShoppingBag,
  Download,
  Settings,
  User,
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const menuItems = [
  {
    id: 'overview',
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
  },
  {
    id: 'my-products',
    label: 'My Products',
    icon: Package,
    path: '/dashboard/my-products',
  },
  {
    id: 'wishlist',
    label: 'Wishlist',
    icon: Heart,
    path: '/dashboard/wishlist',
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: ShoppingBag,
    path: '/dashboard/orders',
  },
  {
    id: 'downloads',
    label: 'Downloads',
    icon: Download,
    path: '/dashboard/downloads',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    path: '/dashboard/settings',
  },
];

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden flex items-center space-x-2 bg-white rounded-xl shadow-sm border border-gray-100 px-4 py-3"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="font-medium">Menu</span>
          </button>

          {/* Sidebar */}
          <aside className={`
            lg:w-72 lg:flex-shrink-0
            ${sidebarOpen ? 'block' : 'hidden lg:block'}
          `}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-6">
              {/* User Profile Header */}
              <div className="p-6 bg-gradient-to-r from-orange-500 to-orange-600">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                    {user?.avatar ? (
                      <img
                        src={user.avatar.startsWith('http') ? user.avatar : `/storage/${user.avatar}`}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-7 h-7 text-white" />
                    )}
                  </div>
                  <div className="text-white">
                    <h3 className="font-semibold truncate">{user?.name || 'User'}</h3>
                    <p className="text-orange-100 text-sm truncate">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="p-4">
                <ul className="space-y-1">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);

                    return (
                      <li key={item.id}>
                        <Link
                          to={item.path}
                          onClick={() => setSidebarOpen(false)}
                          className={`
                            flex items-center justify-between px-4 py-3 rounded-xl transition-all
                            ${active
                              ? 'bg-orange-50 text-orange-600'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }
                          `}
                        >
                          <div className="flex items-center space-x-3">
                            <Icon className={`w-5 h-5 ${active ? 'text-orange-500' : ''}`} />
                            <span className="font-medium">{item.label}</span>
                          </div>
                          {active && <ChevronRight className="w-4 h-4" />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Logout Button */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 px-4 py-3 w-full text-left text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardLayout;
