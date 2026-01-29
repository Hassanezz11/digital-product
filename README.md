# 🚀 DigitalMarket

> A modern, full-stack digital products marketplace connecting creators with learners in Morocco.

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Laravel](https://img.shields.io/badge/Laravel-v11-orange?logo=laravel)](https://laravel.com)
[![React](https://img.shields.io/badge/React-v18-blue?logo=react)](https://react.dev)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-blue?logo=mysql)](https://www.mysql.com)
[![API](https://img.shields.io/badge/API-RESTful-green)](https://en.wikipedia.org/wiki/Representational_state_transfer)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [📚 API Documentation](#-api-documentation)
- [🔐 Authentication](#-authentication)
- [📱 Features In Detail](#-features-in-detail)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

### 🛍️ **For Customers**
- 🔍 Browse thousands of digital products across multiple categories
- 📚 Purchase and access courses, templates, AI agents, and more
- ❤️ Add products to wishlist and save for later
- 🛒 Smooth shopping cart and checkout experience
- ⭐ Leave reviews and ratings on products
- 📧 Subscribe to newsletter for updates and deals
- 🌍 Multi-language support
- 💳 Secure payment processing

### 🎨 **For Creators**
- 📝 Create and publish digital products with ease
- 📊 Dashboard to manage products and sales
- 💰 Track earnings and revenue
- 📈 Analytics and performance metrics
- 🖼️ Upload product images and media
- 🏷️ Organize products with categories and tags

### 👨‍💼 **For Admins**
- 🎛️ Complete admin dashboard
- 📦 Manage all products, categories, and users
- 💬 Handle customer messages and support tickets
- 📰 Blog management system
- 🎯 Banner and homepage customization
- 📊 Site analytics and statistics
- ⚙️ Settings management
- 👥 User role management

---

## 🛠️ Tech Stack

### **Backend**
- **Framework**: Laravel 11 (PHP 8.2+)
- **Database**: MySQL 8.0+
- **Authentication**: Laravel Sanctum (Token-based)
- **Mail**: SMTP Configuration
- **Storage**: Local filesystem + AWS S3 compatible
- **Queue**: Redis/Database driven

### **Frontend**
- **Framework**: React 18 with Hooks
- **Styling**: Tailwind CSS + Custom Components
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Context API
- **Build Tool**: Vite
- **UI Components**: Custom button, modal, badge components

### **DevTools**
- **Version Control**: Git
- **Package Manager**: Composer (PHP), npm (JavaScript)
- **Code Quality**: Laravel Pint, ESLint
- **Testing**: Pest (PHP), Vitest (JavaScript)

---

## 📁 Project Structure

```
degital-product/
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/        # API controllers
│   │   ├── Middleware/             # Custom middleware
│   │   └── Requests/               # Form requests & validation
│   ├── Models/                     # Eloquent models
│   └── Mail/                       # Mailable classes
├── database/
│   ├── migrations/                 # Database migrations
│   ├── seeders/                    # Database seeders
│   └── factories/                  # Model factories
├── frontend/
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   ├── components/             # Reusable components
│   │   ├── services/               # API services
│   │   ├── hooks/                  # Custom React hooks
│   │   └── styles/                 # Global styles
│   ├── package.json
│   └── vite.config.js
├── routes/
│   ├── api.php                     # API routes
│   ├── web.php                     # Web routes
│   └── auth.php                    # Authentication routes
├── config/                         # Configuration files
├── storage/                        # Files, logs, caches
├── tests/                          # Test files
└── public/                         # Public assets
```

---

## 🚀 Getting Started

### **Prerequisites**
- PHP 8.2+ with composer
- Node.js 16+ with npm
- MySQL 8.0+
- Git

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/digital-market.git
   cd digital-market
   ```

2. **Setup Backend**
   ```bash
   # Install dependencies
   composer install

   # Copy environment file
   cp .env.example .env

   # Generate application key
   php artisan key:generate

   # Configure database in .env
   # Run migrations
   php artisan migrate

   # Seed default data (optional)
   php artisan db:seed
   ```

3. **Setup Frontend**
   ```bash
   cd frontend

   # Install dependencies
   npm install

   # Create .env file (if needed)
   cp .env.example .env

   # Start development server
   npm run dev
   ```

4. **Start Development Servers**
   ```bash
   # Terminal 1: Laravel Backend
   php artisan serve

   # Terminal 2: React Frontend
   cd frontend
   npm run dev
   ```

5. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000/api
   - Admin Panel: http://localhost:5173/admin

---

## 📚 API Documentation

### **Base URL**
```
http://localhost:8000/api
```

### **Authentication**
All authenticated endpoints require the `Authorization: Bearer {token}` header.

### **Key Endpoints**

#### Products
- `GET /products` - List all products
- `GET /products/{slug}` - Get product details
- `POST /admin/products` - Create product (admin)
- `PUT /admin/products/{id}` - Update product (admin)
- `DELETE /admin/products/{id}` - Delete product (admin)

#### Blog
- `GET /blog` - List blog posts
- `GET /blog/{slug}` - Get blog post
- `POST /admin/blog` - Create blog post (admin)
- `PUT /admin/blog/{id}` - Update blog post (admin)

#### Orders
- `GET /orders` - User's orders
- `POST /orders` - Create order
- `GET /orders/{id}` - Order details

#### Contact Messages
- `POST /contact` - Submit contact form
- `GET /admin/contact-messages` - View all messages (admin)
- `POST /admin/contact-messages/{id}/reply` - Reply to message (admin)

---

## 🔐 Authentication

### **Registration**
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

### **Login**
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### **Response**
```json
{
  "user": { ... },
  "token": "your_access_token"
}
```

---

## 📱 Features In Detail

### 🎨 **Homepage**
- Dynamic hero banner carousel
- Featured products section
- Category showcase
- Testimonials
- Call-to-action sections

### 📦 **Product Management**
- Multiple product types (courses, templates, AI agents, etc.)
- Product images and media uploads
- Pricing and discount management
- Inventory tracking
- Product reviews and ratings

### 📰 **Blog System**
- Rich content editor
- Category management
- Newsletter subscription
- SEO-friendly URLs
- Featured image support

### 💳 **Shopping Cart & Checkout**
- Add/remove items
- Apply discount codes
- Order summary
- Secure checkout process
- Order history

### 👥 **User Dashboard**
- Profile management
- Order history
- Downloaded products
- Wishlist management
- Account settings

### 📊 **Admin Dashboard**
- Analytics and statistics
- Product management
- Category management
- User management
- Banner management
- Blog management
- Settings management
- Message handling

---

## 🧪 Testing

### **Run Backend Tests**
```bash
php artisan test
```

### **Run Frontend Tests**
```bash
cd frontend
npm run test
```

---

## 🔧 Configuration

### **Database**
Configure your database connection in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=digital_market
DB_USERNAME=root
DB_PASSWORD=
```

### **Mail**
Configure mail driver in `.env`:
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_FROM_ADDRESS=noreply@digitalmarket.com
```

### **Storage**
Configure file storage in `config/filesystems.php`:
```php
'disks' => [
    'local' => [
        'driver' => 'local',
        'root' => storage_path('app'),
    ],
    'public' => [
        'driver' => 'local',
        'root' => storage_path('app/public'),
        'url' => env('APP_URL').'/storage',
    ],
]
```

---

## 🚀 Deployment

### **Heroku / Cloud Platform**
1. Set up environment variables
2. Run migrations: `php artisan migrate --force`
3. Build frontend: `npm run build`
4. Deploy with your platform's CLI

### **VPS Deployment**
1. SSH into server
2. Clone repository
3. Install dependencies: `composer install --optimize-autoloader --no-dev`
4. Run migrations
5. Configure web server (Nginx/Apache)
6. Set up SSL certificate

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### **Code Style**
- PHP: Laravel Pint (`./vendor/bin/pint`)
- JavaScript: ESLint (`npm run lint`)

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👏 Acknowledgments

- [Laravel](https://laravel.com) - Web application framework
- [React](https://react.dev) - JavaScript library
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [Lucide Icons](https://lucide.dev) - Beautiful icon library

---

## 📞 Support

For support, email us at support@digitalmarket.com or open an issue on GitHub.

---

<div align="center">

### Made with ❤️ by DigitalMarket Team

**[Website](https://digitalmarket.com)** • **[Twitter](https://twitter.com)** • **[Email](mailto:contact@digitalmarket.com)**

</div>

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
