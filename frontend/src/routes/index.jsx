import { Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import GuestRoute from '../components/GuestRoute';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';
import VerifyEmail from '../pages/auth/VerifyEmail';
import Unauthorized from '../pages/Unauthorized';

// Public Pages
import Home from '../pages/Home';
import Products from '../pages/shop/Products';
import ProductDetail from '../pages/shop/ProductDetail';
import Categories from '../pages/shop/Categories';
import Contact from '../pages/support/Contact';
import About from '../pages/company/About';
import Careers from '../pages/company/Careers';
import Blog from '../pages/company/Blog';
import BlogPost from '../pages/company/BlogPost';
import Press from '../pages/company/Press';
import HelpCenter from '../pages/support/HelpCenter';
import FAQs from '../pages/support/FAQs';
import RefundPolicy from '../pages/legal/RefundPolicy';
import TermsOfService from '../pages/legal/TermsOfService';
import PrivacyPolicy from '../pages/legal/PrivacyPolicy';
import BecomeCreator from '../pages/creator/BecomeCreator';
import CreatorDashboard from '../pages/creator/CreatorDashboard';
import AffiliateProgram from '../pages/creator/AffiliateProgram';
import Resources from '../pages/company/Resources';

// Cart & Checkout Pages
import Cart from '../pages/shop/Cart';
import Checkout from '../pages/shop/Checkout';

// User Dashboard Pages
import DashboardOverview from '../pages/dashboard/DashboardOverview';
import MyProducts from '../pages/dashboard/MyProducts';
import Wishlist from '../pages/dashboard/Wishlist';
import Orders from '../pages/dashboard/Orders';
import Downloads from '../pages/dashboard/Downloads';
import Settings from '../pages/dashboard/Settings';

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard';
import AdminUserList from '../pages/admin/users/UserList';
import AdminUserForm from '../pages/admin/users/UserForm';
import AdminUserDetail from '../pages/admin/users/UserDetail';
import AdminOrderList from '../pages/admin/orders/OrderList';
import AdminOrderDetail from '../pages/admin/orders/OrderDetail';
import AdminProductList from '../pages/admin/products/ProductList';
import AdminProductForm from '../pages/admin/products/ProductForm';
import AdminCategoryList from '../pages/admin/categories/CategoryList';
import AdminCategoryForm from '../pages/admin/categories/CategoryForm';
import AdminBlogList from '../pages/admin/blog/BlogList';
import AdminBlogForm from '../pages/admin/blog/BlogForm';
import AdminBannerList from '../pages/admin/banners/BannerList';
import AdminBannerForm from '../pages/admin/banners/BannerForm';
import AdminSettings from '../pages/admin/settings/Settings';
import AdminReviewList from '../pages/admin/reviews/ReviewList';
import AdminCouponList from '../pages/admin/coupons/CouponList';
import AdminCouponForm from '../pages/admin/coupons/CouponForm';
import AdminMessageList from '../pages/admin/messages/MessageList';
import AdminMessageDetail from '../pages/admin/messages/MessageDetail';
import AdminNewsletterList from '../pages/admin/newsletter/NewsletterList';

/**
 * Application Routes Configuration
 *
 * Route Structure:
 * - Public routes (accessible to everyone)
 * - Guest routes (only for non-authenticated users)
 * - Protected routes (require authentication)
 *   - User routes
 *   - Admin routes
 */
const routes = [
  // ==================== PUBLIC ROUTES ====================
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/unauthorized',
    element: <Unauthorized />,
  },

  // ==================== GUEST ROUTES (Only for non-authenticated users) ====================
  {
    path: '/login',
    element: (
      <GuestRoute>
        <Login />
      </GuestRoute>
    ),
  },
  {
    path: '/register',
    element: (
      <GuestRoute>
        <Register />
      </GuestRoute>
    ),
  },
  {
    path: '/forgot-password',
    element: (
      <GuestRoute>
        <ForgotPassword />
      </GuestRoute>
    ),
  },
  {
    path: '/reset-password',
    element: (
      <GuestRoute>
        <ResetPassword />
      </GuestRoute>
    ),
  },
  {
    path: '/verify-email',
    element: <VerifyEmail />,
  },

  // ==================== USER ROUTES (Authenticated users) ====================

  // Cart & Checkout
  {
    path: '/cart',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Cart />
      </ProtectedRoute>
    ),
  },
  {
    path: '/checkout',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Checkout />
      </ProtectedRoute>
    ),
  },

  // Dashboard Routes
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <DashboardOverview />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/my-products',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <MyProducts />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/wishlist',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Wishlist />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/orders',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Orders />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/orders/:orderNumber',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Orders />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/downloads',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Downloads />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/downloads/:productId',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Downloads />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/settings',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Settings />
      </ProtectedRoute>
    ),
  },

  // Legacy User Profile (redirect to settings)
  {
    path: '/profile',
    element: (
      <ProtectedRoute allowedRoles={['user', 'admin']}>
        <Settings />
      </ProtectedRoute>
    ),
  },

  // ==================== ADMIN ROUTES (Admin only) ====================
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/users',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminUserList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/users/new',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminUserForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/users/:id',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminUserDetail />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/users/:id/edit',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminUserForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/orders',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminOrderList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/orders/:orderNumber',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminOrderDetail />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/products',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminProductList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/products/new',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminProductForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/products/:id/edit',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminProductForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/categories',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminCategoryList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/categories/:id/edit',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminCategoryForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/blog',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminBlogList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/blog/new',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminBlogForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/blog/:id/edit',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminBlogForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/banners',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminBannerList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/banners/new',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminBannerForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/banners/:id/edit',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminBannerForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/settings',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminSettings />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/reviews',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminReviewList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/coupons',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminCouponList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/coupons/new',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminCouponForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/coupons/:id/edit',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminCouponForm />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/messages',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminMessageList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/messages/:id',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminMessageDetail />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/newsletter',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminNewsletterList />
      </ProtectedRoute>
    ),
  },

  // ==================== PUBLIC PRODUCT ROUTES ====================
  {
    path: '/products',
    element: <Products />,
  },

  {
    path: '/products/:slug',
    element: <ProductDetail />,
  },

  {
    path: '/categories',
    element: <Categories />,
  },

  {
    path: '/categories/:categorySlug',
    element: <Products />,
  },

  {
    path: '/about',
    element: <About />,
  },

  {
    path: '/contact',
    element: <Contact />,
  },

  {
    path: '/careers',
    element: <Careers />,
  },

  {
    path: '/blog',
    element: <Blog />,
  },

  {
    path: '/blog/:slug',
    element: <BlogPost />,
  },

  {
    path: '/press',
    element: <Press />,
  },

  {
    path: '/help',
    element: <HelpCenter />,
  },

  {
    path: '/faqs',
    element: <FAQs />,
  },

  {
    path: '/refund-policy',
    element: <RefundPolicy />,
  },

  {
    path: '/terms',
    element: <TermsOfService />,
  },

  {
    path: '/privacy',
    element: <PrivacyPolicy />,
  },

  {
    path: '/become-creator',
    element: <BecomeCreator />,
  },

  {
    path: '/creator/dashboard',
    element: <CreatorDashboard />,
  },

  {
    path: '/affiliate',
    element: <AffiliateProgram />,
  },

  {
    path: '/resources',
    element: <Resources />,
  },

  // ==================== CATCH ALL (404) ====================
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
];

export default routes;
