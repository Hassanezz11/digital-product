<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserProductAccess;
use App\Models\Order;
use App\Models\Review;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class UserDashboardController extends Controller
{
    /**
     * Get dashboard overview stats
     */
    public function overview()
    {
        $userId = auth()->id();

        $stats = [
            'total_products' => UserProductAccess::where('user_id', $userId)->count(),
            'total_orders' => Order::where('user_id', $userId)->count(),
            'completed_orders' => Order::where('user_id', $userId)->where('status', 'completed')->count(),
            'pending_orders' => Order::where('user_id', $userId)->where('status', 'pending')->count(),
            'total_spent' => Order::where('user_id', $userId)->where('status', 'completed')->sum('final_amount'),
            'reviews_written' => Review::where('user_id', $userId)->count(),
        ];

        // Recent purchases
        $recentPurchases = UserProductAccess::where('user_id', $userId)
            ->with(['product:id,title,slug,thumbnail_url,product_type'])
            ->latest()
            ->take(5)
            ->get();

        // Recent orders
        $recentOrders = Order::where('user_id', $userId)
            ->with(['orderItems.product:id,title,slug,thumbnail_url'])
            ->latest()
            ->take(5)
            ->get();

        return response()->json([
            'stats' => $stats,
            'recent_purchases' => $recentPurchases,
            'recent_orders' => $recentOrders,
        ]);
    }

    /**
     * Get user's purchased products (My Library)
     */
    public function myProducts(Request $request)
    {
        $query = UserProductAccess::where('user_id', auth()->id())
            ->with(['product' => function ($q) {
                $q->select('id', 'title', 'slug', 'price', 'thumbnail_url', 'product_type', 'description', 'rating_avg', 'status')
                  ->with(['productLinks', 'courseContents']);
            }]);

        // Filter by product type
        if ($request->filled('type')) {
            $query->whereHas('product', function ($q) use ($request) {
                $q->where('product_type', $request->type);
            });
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->whereHas('product', function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%");
            });
        }

        $perPage = min($request->get('per_page', 12), 50);
        $products = $query->latest()->paginate($perPage);

        return response()->json($products);
    }

    /**
     * Get product download links (only for owned products)
     */
    public function getDownloadLinks($productId)
    {
        // Verify user owns this product
        $access = UserProductAccess::where('user_id', auth()->id())
            ->where('product_id', $productId)
            ->first();

        if (!$access) {
            return response()->json([
                'message' => 'You do not have access to this product',
            ], 403);
        }

        // Check if access has expired
        if ($access->expires_at && $access->expires_at < now()) {
            return response()->json([
                'message' => 'Your access to this product has expired',
            ], 403);
        }

        $access->load(['product' => function ($q) {
            $q->with(['productLinks', 'courseContents' => function ($q) {
                $q->orderBy('order');
            }]);
        }]);

        return response()->json([
            'product' => $access->product,
            'access' => $access,
        ]);
    }

    /**
     * Check if user has access to a product
     */
    public function checkAccess($productId)
    {
        $access = UserProductAccess::where('user_id', auth()->id())
            ->where('product_id', $productId)
            ->first();

        $hasAccess = $access && (!$access->expires_at || $access->expires_at > now());

        return response()->json([
            'has_access' => $hasAccess,
            'access' => $access,
        ]);
    }

    /**
     * Get user profile
     */
    public function profile()
    {
        $user = auth()->user();

        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'avatar' => $user->avatar,
                'phone' => $user->phone,
                'bio' => $user->bio,
                'created_at' => $user->created_at,
            ],
        ]);
    }

    /**
     * Update user profile
     */
    public function updateProfile(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'phone' => 'nullable|string|max:20',
            'bio' => 'nullable|string|max:500',
        ]);

        $user->update($validated);

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user,
        ]);
    }

    /**
     * Update user avatar
     */
    public function updateAvatar(Request $request)
    {
        $request->validate([
            'avatar' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $user = auth()->user();

        // Delete old avatar if exists
        if ($user->avatar && !str_starts_with($user->avatar, 'http')) {
            Storage::disk('public')->delete($user->avatar);
        }

        // Store new avatar
        $path = $request->file('avatar')->store('avatars', 'public');
        $user->update(['avatar' => $path]);

        return response()->json([
            'message' => 'Avatar updated successfully',
            'avatar' => Storage::url($path),
        ]);
    }

    /**
     * Change password
     */
    public function changePassword(Request $request)
    {
        $validated = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed',
        ]);

        $user = auth()->user();

        if (!Hash::check($validated['current_password'], $user->password)) {
            return response()->json([
                'message' => 'Current password is incorrect',
            ], 422);
        }

        $user->update([
            'password' => Hash::make($validated['new_password']),
        ]);

        return response()->json([
            'message' => 'Password changed successfully',
        ]);
    }

    /**
     * Get notification preferences
     */
    public function getNotificationPreferences()
    {
        $user = auth()->user();

        return response()->json([
            'preferences' => $user->notification_preferences ?? [
                'email_orders' => true,
                'email_promotions' => true,
                'email_updates' => true,
            ],
        ]);
    }

    /**
     * Update notification preferences
     */
    public function updateNotificationPreferences(Request $request)
    {
        $validated = $request->validate([
            'email_orders' => 'boolean',
            'email_promotions' => 'boolean',
            'email_updates' => 'boolean',
        ]);

        $user = auth()->user();
        $user->update([
            'notification_preferences' => $validated,
        ]);

        return response()->json([
            'message' => 'Notification preferences updated',
            'preferences' => $validated,
        ]);
    }

    /**
     * Delete account
     */
    public function deleteAccount(Request $request)
    {
        $validated = $request->validate([
            'password' => 'required|string',
        ]);

        $user = auth()->user();

        if (!Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'message' => 'Password is incorrect',
            ], 422);
        }

        // Delete user's data
        $user->delete();

        return response()->json([
            'message' => 'Account deleted successfully',
        ]);
    }
}
