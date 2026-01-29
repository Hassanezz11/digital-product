<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\UserProductAccess;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Get all users (admin)
     */
    public function index(Request $request)
    {
        $query = User::query();

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        // Filter by role
        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        // Filter by email verification status
        if ($request->filled('verified')) {
            if ($request->boolean('verified')) {
                $query->whereNotNull('email_verified_at');
            } else {
                $query->whereNull('email_verified_at');
            }
        }

        // Add counts
        $query->withCount(['orders', 'reviews']);

        // Sorting
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');

        $allowedSorts = ['created_at', 'name', 'email', 'orders_count'];
        if (in_array($sortBy, $allowedSorts)) {
            $query->orderBy($sortBy, $sortOrder === 'asc' ? 'asc' : 'desc');
        }

        $perPage = min($request->get('per_page', 15), 50);
        $users = $query->paginate($perPage);

        return response()->json($users);
    }

    /**
     * Get single user (admin)
     */
    public function show($id)
    {
        $user = User::withCount(['orders', 'reviews'])
            ->findOrFail($id);

        // Get user's recent orders
        $recentOrders = $user->orders()
            ->with('orderItems.product:id,title,slug')
            ->latest()
            ->limit(5)
            ->get();

        // Get user's product access
        $productAccess = UserProductAccess::where('user_id', $id)
            ->with('product:id,title,slug,thumbnail_url')
            ->get();

        return response()->json([
            'user' => $user,
            'recent_orders' => $recentOrders,
            'product_access' => $productAccess,
        ]);
    }

    /**
     * Create new user (admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => 'in:user,admin',
            'email_verified' => 'boolean',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'] ?? 'user',
            'email_verified_at' => $request->boolean('email_verified') ? now() : null,
        ]);

        return response()->json([
            'message' => 'User created successfully',
            'user' => $user,
        ], 201);
    }

    /**
     * Update user (admin)
     */
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8',
            'role' => 'in:user,admin',
            'email_verified' => 'boolean',
        ]);

        // Prevent admin from demoting themselves
        if ($user->id === auth()->id() && isset($validated['role']) && $validated['role'] !== 'admin') {
            return response()->json([
                'message' => 'You cannot change your own role',
            ], 422);
        }

        $updateData = [
            'name' => $validated['name'] ?? $user->name,
            'email' => $validated['email'] ?? $user->email,
            'role' => $validated['role'] ?? $user->role,
        ];

        // Update password if provided
        if (!empty($validated['password'])) {
            $updateData['password'] = Hash::make($validated['password']);
        }

        // Update email verification status
        if (isset($request->email_verified)) {
            $updateData['email_verified_at'] = $request->boolean('email_verified') ? now() : null;
        }

        $user->update($updateData);

        return response()->json([
            'message' => 'User updated successfully',
            'user' => $user,
        ]);
    }

    /**
     * Delete user (admin)
     */
    public function destroy($id)
    {
        $user = User::findOrFail($id);

        // Prevent admin from deleting themselves
        if ($user->id === auth()->id()) {
            return response()->json([
                'message' => 'You cannot delete your own account',
            ], 422);
        }

        // Check if user has orders
        if ($user->orders()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete user with existing orders. Consider deactivating instead.',
            ], 422);
        }

        // Delete related data
        $user->reviews()->delete();
        $user->cart()->delete();
        UserProductAccess::where('user_id', $id)->delete();

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully',
        ]);
    }

    /**
     * Grant product access to user (admin)
     */
    public function grantAccess(Request $request, $id)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'access_type' => 'in:purchase,gift,promo',
            'expires_at' => 'nullable|date|after:now',
        ]);

        $user = User::findOrFail($id);

        // Check if access already exists
        $existingAccess = UserProductAccess::where('user_id', $id)
            ->where('product_id', $validated['product_id'])
            ->first();

        if ($existingAccess) {
            return response()->json([
                'message' => 'User already has access to this product',
            ], 422);
        }

        $access = UserProductAccess::create([
            'user_id' => $id,
            'product_id' => $validated['product_id'],
            'order_id' => null,
            'access_type' => $validated['access_type'] ?? 'gift',
            'expires_at' => $validated['expires_at'] ?? null,
        ]);

        $access->load('product:id,title,slug');

        return response()->json([
            'message' => 'Product access granted successfully',
            'access' => $access,
        ]);
    }

    /**
     * Revoke product access from user (admin)
     */
    public function revokeAccess($userId, $productId)
    {
        $access = UserProductAccess::where('user_id', $userId)
            ->where('product_id', $productId)
            ->firstOrFail();

        $access->delete();

        return response()->json([
            'message' => 'Product access revoked successfully',
        ]);
    }

    /**
     * Get user statistics (admin)
     */
    public function statistics()
    {
        $stats = [
            'total_users' => User::count(),
            'admin_users' => User::where('role', 'admin')->count(),
            'regular_users' => User::where('role', 'user')->count(),
            'verified_users' => User::whereNotNull('email_verified_at')->count(),
            'unverified_users' => User::whereNull('email_verified_at')->count(),
            'new_users_this_month' => User::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'new_users_today' => User::whereDate('created_at', today())->count(),
        ];

        return response()->json($stats);
    }
}
