<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SocialAuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\WishlistController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\ContactMessageController;
use App\Http\Controllers\Api\SiteSettingController;
use App\Http\Controllers\Api\BannerController;
use App\Http\Controllers\Api\CouponController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\UserDashboardController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\BlogPostController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// ==================== PUBLIC AUTH ROUTES ====================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// Email verification (public - uses signed URLs)
Route::get('/email/verify/{id}/{hash}', [AuthController::class, 'verifyEmail'])
    ->middleware(['signed'])
    ->name('verification.verify');

// ==================== SOCIAL AUTH ROUTES ====================
Route::prefix('auth')->group(function () {
    Route::get('/{provider}/redirect', [SocialAuthController::class, 'redirect']);
    Route::get('/{provider}/callback', [SocialAuthController::class, 'callback']);
    Route::post('/{provider}/token', [SocialAuthController::class, 'handleToken']);
});

// ==================== PUBLIC ROUTES ====================

// Categories
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{slug}', [CategoryController::class, 'show']);

// Products (specific routes BEFORE generic {slug} route)
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/featured', [ProductController::class, 'featured']);
Route::get('/products/{slug}/related', [ProductController::class, 'related']);
Route::get('/products/{slug}', [ProductController::class, 'show']);
Route::get('/products/{slug}/reviews', [ReviewController::class, 'index']);

// Banners
Route::get('/banners', [BannerController::class, 'index']);

// Newsletter
Route::post('/newsletter/subscribe', [NewsletterController::class, 'subscribe']);

// Site Settings
Route::get('/settings', [SiteSettingController::class, 'index']);
Route::get('/settings/about', [SiteSettingController::class, 'about']);
Route::get('/settings/group/{group}', [SiteSettingController::class, 'byGroup']);

// Blog Posts (public)
Route::get('/blog', [BlogPostController::class, 'index']);
Route::get('/blog/categories', [BlogPostController::class, 'categories']);
Route::get('/blog/{slug}', [BlogPostController::class, 'show']);

// ==================== PROTECTED AUTH ROUTES ====================
Route::middleware(['auth:sanctum'])->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Email verification
    Route::post('/email/verification-notification', [AuthController::class, 'sendVerificationEmail'])
        ->middleware(['throttle:6,1'])
        ->name('verification.send');

    // Profile management
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/profile/avatar', [AuthController::class, 'updateAvatar']);
    Route::put('/profile/password', [AuthController::class, 'changePassword']);
    Route::delete('/profile', [AuthController::class, 'deleteAccount']);

    // ==================== USER ROUTES ====================

    // Cart
    Route::prefix('cart')->group(function () {
        Route::get('/', [CartController::class, 'index']);
        Route::get('/count', [CartController::class, 'count']);
        Route::post('/items', [CartController::class, 'addItem']);
        Route::put('/items/{itemId}', [CartController::class, 'updateItem']);
        Route::delete('/items/{itemId}', [CartController::class, 'removeItem']);
        Route::delete('/', [CartController::class, 'clear']);
        Route::post('/coupon', [CartController::class, 'applyCoupon']);
        Route::delete('/coupon', [CartController::class, 'removeCoupon']);
    });

    // Wishlist
    Route::prefix('wishlist')->group(function () {
        Route::get('/', [WishlistController::class, 'index']);
        Route::get('/count', [WishlistController::class, 'count']);
        Route::post('/', [WishlistController::class, 'store']);
        Route::post('/toggle', [WishlistController::class, 'toggle']);
        Route::get('/check/{productId}', [WishlistController::class, 'check']);
        Route::delete('/{productId}', [WishlistController::class, 'destroy']);
        Route::post('/move-to-cart', [WishlistController::class, 'moveToCart']);
        Route::delete('/', [WishlistController::class, 'clear']);
    });

    // User Dashboard
    Route::prefix('dashboard')->group(function () {
        Route::get('/overview', [UserDashboardController::class, 'overview']);
        Route::get('/my-products', [UserDashboardController::class, 'myProducts']);
        Route::get('/products/{productId}/download', [UserDashboardController::class, 'getDownloadLinks']);
        Route::get('/products/{productId}/access', [UserDashboardController::class, 'checkAccess']);
        Route::get('/profile', [UserDashboardController::class, 'profile']);
        Route::put('/profile', [UserDashboardController::class, 'updateProfile']);
        Route::post('/profile/avatar', [UserDashboardController::class, 'updateAvatar']);
        Route::put('/profile/password', [UserDashboardController::class, 'changePassword']);
        Route::get('/notifications', [UserDashboardController::class, 'getNotificationPreferences']);
        Route::put('/notifications', [UserDashboardController::class, 'updateNotificationPreferences']);
        Route::delete('/account', [UserDashboardController::class, 'deleteAccount']);
    });

    // Orders
    Route::prefix('orders')->group(function () {
        Route::get('/', [OrderController::class, 'index']);
        Route::post('/', [OrderController::class, 'store']);
        Route::get('/{orderNumber}', [OrderController::class, 'show']);
        Route::post('/{orderNumber}/pay', [OrderController::class, 'processPayment']);
        Route::post('/{orderNumber}/cancel', [OrderController::class, 'cancel']);
    });

    // Reviews
    Route::post('/products/{slug}/reviews', [ReviewController::class, 'store']);
    Route::get('/products/{slug}/can-review', [ReviewController::class, 'canReview']);
    Route::put('/reviews/{reviewId}', [ReviewController::class, 'update']);
    Route::delete('/reviews/{reviewId}', [ReviewController::class, 'destroy']);

    // Contact Messages
    Route::prefix('contact')->group(function () {
        Route::get('/', [ContactMessageController::class, 'index']);
        Route::post('/', [ContactMessageController::class, 'store']);
        Route::get('/{id}', [ContactMessageController::class, 'show']);
    });

    // Coupon validation
    Route::post('/coupons/validate', [CouponController::class, 'validate']);

    // ==================== ADMIN ROUTES ====================
    Route::middleware(['admin'])->prefix('admin')->group(function () {
        // Dashboard
        Route::get('/dashboard', function () {
            return response()->json([
                'message' => 'Welcome to Admin Dashboard',
                'user' => auth()->user(),
            ]);
        });

        // Categories
        Route::prefix('categories')->group(function () {
            Route::post('/', [CategoryController::class, 'store']);
            Route::put('/{id}', [CategoryController::class, 'update']);
            Route::delete('/{id}', [CategoryController::class, 'destroy']);
            Route::post('/reorder', [CategoryController::class, 'reorder']);
        });

        // Products
        Route::prefix('products')->group(function () {
            Route::get('/', [ProductController::class, 'adminIndex']);
            Route::post('/', [ProductController::class, 'store']);
            Route::get('/{id}', [ProductController::class, 'adminShow']);
            Route::put('/{id}', [ProductController::class, 'update']);
            Route::delete('/{id}', [ProductController::class, 'destroy']);
            Route::post('/upload-image', [ProductController::class, 'uploadImage']);
        });

        // Orders
        Route::prefix('orders')->group(function () {
            Route::get('/', [OrderController::class, 'adminIndex']);
            Route::get('/statistics', [OrderController::class, 'statistics']);
            Route::get('/{orderNumber}', [OrderController::class, 'adminShow']);
            Route::put('/{orderNumber}/status', [OrderController::class, 'updateStatus']);
        });

        // Reviews
        Route::prefix('reviews')->group(function () {
            Route::get('/', [ReviewController::class, 'adminIndex']);
            Route::put('/{reviewId}/approval', [ReviewController::class, 'updateApproval']);
            Route::delete('/{reviewId}', [ReviewController::class, 'adminDestroy']);
        });

        // Users
        Route::prefix('users')->group(function () {
            Route::get('/', [UserController::class, 'index']);
            Route::get('/statistics', [UserController::class, 'statistics']);
            Route::post('/', [UserController::class, 'store']);
            Route::get('/{id}', [UserController::class, 'show']);
            Route::put('/{id}', [UserController::class, 'update']);
            Route::delete('/{id}', [UserController::class, 'destroy']);
            Route::post('/{id}/grant-access', [UserController::class, 'grantAccess']);
            Route::delete('/{userId}/revoke-access/{productId}', [UserController::class, 'revokeAccess']);
        });

        // Banners
        Route::prefix('banners')->group(function () {
            Route::get('/', [BannerController::class, 'adminIndex']);
            Route::post('/', [BannerController::class, 'store']);
            Route::get('/{id}', [BannerController::class, 'show']);
            Route::put('/{id}', [BannerController::class, 'update']);
            Route::delete('/{id}', [BannerController::class, 'destroy']);
            Route::post('/upload-image', [BannerController::class, 'uploadImage']);
            Route::post('/reorder', [BannerController::class, 'reorder']);
            Route::post('/{id}/toggle-active', [BannerController::class, 'toggleActive']);
        });

        // Coupons
        Route::prefix('coupons')->group(function () {
            Route::get('/', [CouponController::class, 'index']);
            Route::get('/statistics', [CouponController::class, 'statistics']);
            Route::post('/', [CouponController::class, 'store']);
            Route::get('/{id}', [CouponController::class, 'show']);
            Route::put('/{id}', [CouponController::class, 'update']);
            Route::delete('/{id}', [CouponController::class, 'destroy']);
            Route::post('/{id}/toggle-active', [CouponController::class, 'toggleActive']);
        });

        // Contact Messages
        Route::prefix('contact-messages')->group(function () {
            Route::get('/', [ContactMessageController::class, 'adminIndex']);
            Route::get('/statistics', [ContactMessageController::class, 'statistics']);
            Route::get('/{id}', [ContactMessageController::class, 'adminShow']);
            Route::post('/{id}/reply', [ContactMessageController::class, 'reply']);
            Route::put('/{id}/status', [ContactMessageController::class, 'updateStatus']);
            Route::delete('/{id}', [ContactMessageController::class, 'destroy']);
        });

        // Site Settings
        Route::prefix('settings')->group(function () {
            Route::get('/', [SiteSettingController::class, 'adminIndex']);
            Route::post('/', [SiteSettingController::class, 'store']);
            Route::get('/{key}', [SiteSettingController::class, 'show']);
            Route::put('/bulk', [SiteSettingController::class, 'bulkUpdate']);
            Route::delete('/{key}', [SiteSettingController::class, 'destroy']);
            Route::post('/init-defaults', [SiteSettingController::class, 'initDefaults']);
        });

        // Blog Posts
        Route::prefix('blog')->group(function () {
            Route::get('/', [BlogPostController::class, 'adminIndex']);
            Route::post('/', [BlogPostController::class, 'store']);
            Route::get('/{id}', [BlogPostController::class, 'adminShow']);
            Route::put('/{id}', [BlogPostController::class, 'update']);
            Route::delete('/{id}', [BlogPostController::class, 'destroy']);
            Route::post('/upload-image', [BlogPostController::class, 'uploadImage']);
        });

        // Newsletter
        Route::prefix('newsletter')->group(function () {
            Route::get('/', [NewsletterController::class, 'adminIndex']);
            Route::post('/{id}/toggle-active', [NewsletterController::class, 'toggleActive']);
            Route::delete('/{id}', [NewsletterController::class, 'destroy']);
            Route::get('/export', [NewsletterController::class, 'export']);
        });
    });
});
