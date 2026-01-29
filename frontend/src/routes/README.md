# Application Routes Structure

This directory contains the centralized routing configuration for the entire application.

## File Structure

```
routes/
├── index.jsx           # Main routes configuration
└── README.md          # This file
```

## Route Categories

### 1. **Public Routes** (No authentication required)
- `/` - Home page
- `/products` - Product listing
- `/products/:slug` - Product details
- `/categories/:categorySlug` - Category products
- `/search` - Search results
- `/unauthorized` - Unauthorized access page

### 2. **Guest Routes** (Only for non-authenticated users)
- `/login` - Login page
- `/register` - Registration page

### 3. **User Routes** (Authenticated users with 'user' or 'admin' role)
- `/dashboard` - User dashboard
- `/my-products` - User's purchased products
- `/my-products/:productId` - View purchased product
- `/orders` - Order history
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/profile` - User profile

### 4. **Admin Routes** (Admin role only)
- `/admin` - Admin dashboard
- `/admin/categories` - Category management
- `/admin/products` - Product management
- `/admin/products/create` - Create new product
- `/admin/products/:productId/edit` - Edit product
- `/admin/banners` - Banner management
- `/admin/orders` - Order management
- `/admin/orders/:orderId` - Order details
- `/admin/users` - User management
- `/admin/coupons` - Coupon management
- `/admin/analytics` - Analytics dashboard

## How to Add New Routes

### 1. Create the Page Component
```jsx
// src/pages/NewPage.jsx
export default function NewPage() {
  return <div>New Page</div>
}
```

### 2. Import in routes/index.jsx
```jsx
import NewPage from '../pages/NewPage';
```

### 3. Add Route Configuration

**For Public Routes:**
```jsx
{
  path: '/new-page',
  element: <NewPage />,
}
```

**For Authenticated Routes:**
```jsx
{
  path: '/new-page',
  element: (
    <ProtectedRoute allowedRoles={['user', 'admin']}>
      <NewPage />
    </ProtectedRoute>
  ),
}
```

**For Admin Only Routes:**
```jsx
{
  path: '/admin/new-page',
  element: (
    <ProtectedRoute allowedRoles={['admin']}>
      <NewPage />
    </ProtectedRoute>
  ),
}
```

## Route Protection

### ProtectedRoute Component
Used to protect routes that require authentication.

**Props:**
- `allowedRoles` - Array of roles that can access the route (e.g., `['user', 'admin']`)
- `children` - The component to render if authorized

**Example:**
```jsx
<ProtectedRoute allowedRoles={['admin']}>
  <AdminDashboard />
</ProtectedRoute>
```

### GuestRoute Component
Used for routes that should only be accessible to non-authenticated users (like login/register).

**Example:**
```jsx
<GuestRoute>
  <Login />
</GuestRoute>
```

## Navigation

### Using Link Component
```jsx
import { Link } from 'react-router-dom';

<Link to="/products">Browse Products</Link>
<Link to="/admin/products/create">Create Product</Link>
```

### Programmatic Navigation
```jsx
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/dashboard');
  };

  return <button onClick={handleClick}>Go to Dashboard</button>
}
```

## Current Route Status

✅ **Implemented:**
- Home
- Login
- Register
- User Dashboard
- Admin Dashboard
- Unauthorized

⏳ **Pending Implementation:**
- Product pages
- Category pages
- Cart & Checkout
- Order management
- Admin product/category/banner management
- User profile
- Search

## Notes

- All admin routes use `/admin` prefix
- Product slugs are used instead of IDs for SEO-friendly URLs
- 404 redirects to home page (can be changed to a custom 404 page)
- Guest routes automatically redirect authenticated users to their dashboard
- Protected routes redirect unauthorized users to `/unauthorized`
