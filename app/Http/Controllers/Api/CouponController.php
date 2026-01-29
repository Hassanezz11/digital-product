<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    /**
     * Validate coupon (public - authenticated users)
     */
    public function validate(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string',
            'cart_total' => 'required|numeric|min:0',
            'product_ids' => 'nullable|array',
        ]);

        $coupon = Coupon::where('code', strtoupper($validated['code']))
            ->where('is_active', true)
            ->first();

        if (!$coupon) {
            return response()->json([
                'valid' => false,
                'message' => 'Invalid coupon code',
            ], 422);
        }

        // Check dates
        if ($coupon->valid_from && $coupon->valid_from > now()) {
            return response()->json([
                'valid' => false,
                'message' => 'This coupon is not yet active',
            ], 422);
        }

        if ($coupon->valid_until && $coupon->valid_until < now()) {
            return response()->json([
                'valid' => false,
                'message' => 'This coupon has expired',
            ], 422);
        }

        // Check usage limit
        if ($coupon->max_uses && $coupon->used_count >= $coupon->max_uses) {
            return response()->json([
                'valid' => false,
                'message' => 'This coupon has reached its usage limit',
            ], 422);
        }

        // Check minimum order amount
        if ($coupon->min_order_amount && $validated['cart_total'] < $coupon->min_order_amount) {
            return response()->json([
                'valid' => false,
                'message' => "Minimum order amount of \${$coupon->min_order_amount} required",
            ], 422);
        }

        // Check product restrictions
        if (!empty($coupon->product_ids) && !empty($validated['product_ids'])) {
            $validProducts = array_intersect($coupon->product_ids, $validated['product_ids']);
            if (empty($validProducts)) {
                return response()->json([
                    'valid' => false,
                    'message' => 'This coupon is not valid for the products in your cart',
                ], 422);
            }
        }

        // Calculate discount
        $discount = 0;
        if ($coupon->discount_type === 'percentage') {
            $discount = ($validated['cart_total'] * $coupon->discount_value) / 100;
        } else {
            $discount = min($coupon->discount_value, $validated['cart_total']);
        }

        return response()->json([
            'valid' => true,
            'coupon' => [
                'code' => $coupon->code,
                'discount_type' => $coupon->discount_type,
                'discount_value' => $coupon->discount_value,
            ],
            'discount_amount' => round($discount, 2),
            'final_total' => round($validated['cart_total'] - $discount, 2),
        ]);
    }

    // ==================== ADMIN METHODS ====================

    /**
     * Get all coupons (admin)
     */
    public function index(Request $request)
    {
        $query = Coupon::query();

        // Filter by active status
        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        // Search by code
        if ($request->filled('search')) {
            $query->where('code', 'like', '%' . $request->search . '%');
        }

        $query->latest();

        $perPage = min($request->get('per_page', 15), 50);
        $coupons = $query->paginate($perPage);

        return response()->json($coupons);
    }

    /**
     * Get single coupon (admin)
     */
    public function show($id)
    {
        $coupon = Coupon::findOrFail($id);

        return response()->json([
            'coupon' => $coupon,
        ]);
    }

    /**
     * Create coupon (admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:50|unique:coupons,code',
            'discount_type' => 'required|in:percentage,fixed',
            'discount_value' => 'required|numeric|min:0',
            'min_order_amount' => 'nullable|numeric|min:0',
            'max_uses' => 'nullable|integer|min:1',
            'valid_from' => 'nullable|date',
            'valid_until' => 'nullable|date|after_or_equal:valid_from',
            'is_active' => 'boolean',
            'product_ids' => 'nullable|array',
            'product_ids.*' => 'exists:products,id',
        ]);

        // Uppercase the code
        $validated['code'] = strtoupper($validated['code']);

        // Validate percentage discount doesn't exceed 100
        if ($validated['discount_type'] === 'percentage' && $validated['discount_value'] > 100) {
            return response()->json([
                'message' => 'Percentage discount cannot exceed 100%',
            ], 422);
        }

        $coupon = Coupon::create($validated);

        return response()->json([
            'message' => 'Coupon created successfully',
            'coupon' => $coupon,
        ], 201);
    }

    /**
     * Update coupon (admin)
     */
    public function update(Request $request, $id)
    {
        $coupon = Coupon::findOrFail($id);

        $validated = $request->validate([
            'code' => 'sometimes|required|string|max:50|unique:coupons,code,' . $id,
            'discount_type' => 'sometimes|required|in:percentage,fixed',
            'discount_value' => 'sometimes|required|numeric|min:0',
            'min_order_amount' => 'nullable|numeric|min:0',
            'max_uses' => 'nullable|integer|min:1',
            'valid_from' => 'nullable|date',
            'valid_until' => 'nullable|date|after_or_equal:valid_from',
            'is_active' => 'boolean',
            'product_ids' => 'nullable|array',
            'product_ids.*' => 'exists:products,id',
        ]);

        // Uppercase the code if provided
        if (isset($validated['code'])) {
            $validated['code'] = strtoupper($validated['code']);
        }

        // Validate percentage discount
        $discountType = $validated['discount_type'] ?? $coupon->discount_type;
        $discountValue = $validated['discount_value'] ?? $coupon->discount_value;

        if ($discountType === 'percentage' && $discountValue > 100) {
            return response()->json([
                'message' => 'Percentage discount cannot exceed 100%',
            ], 422);
        }

        $coupon->update($validated);

        return response()->json([
            'message' => 'Coupon updated successfully',
            'coupon' => $coupon,
        ]);
    }

    /**
     * Delete coupon (admin)
     */
    public function destroy($id)
    {
        $coupon = Coupon::findOrFail($id);
        $coupon->delete();

        return response()->json([
            'message' => 'Coupon deleted successfully',
        ]);
    }

    /**
     * Toggle coupon active status (admin)
     */
    public function toggleActive($id)
    {
        $coupon = Coupon::findOrFail($id);
        $coupon->update(['is_active' => !$coupon->is_active]);

        return response()->json([
            'message' => $coupon->is_active ? 'Coupon activated' : 'Coupon deactivated',
            'coupon' => $coupon,
        ]);
    }

    /**
     * Get coupon statistics (admin)
     */
    public function statistics()
    {
        $stats = [
            'total_coupons' => Coupon::count(),
            'active_coupons' => Coupon::where('is_active', true)
                ->where(function ($q) {
                    $q->whereNull('valid_until')
                      ->orWhere('valid_until', '>=', now());
                })
                ->count(),
            'expired_coupons' => Coupon::where('valid_until', '<', now())->count(),
            'total_uses' => Coupon::sum('used_count'),
        ];

        return response()->json($stats);
    }
}
