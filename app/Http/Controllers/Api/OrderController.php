<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Cart;
use App\Models\UserProductAccess;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    /**
     * Get user's orders
     */
    public function index(Request $request)
    {
        $query = Order::where('user_id', auth()->id())
            ->with(['orderItems.product:id,title,slug,thumbnail_url,product_type'])
            ->latest();

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $perPage = min($request->get('per_page', 10), 50);
        $orders = $query->paginate($perPage);

        return response()->json($orders);
    }

    /**
     * Get single order
     */
    public function show($orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)
            ->where('user_id', auth()->id())
            ->with(['orderItems.product:id,title,slug,thumbnail_url,product_type,price'])
            ->firstOrFail();

        return response()->json([
            'order' => $order,
        ]);
    }

    /**
     * Create order from cart
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'payment_method' => 'required|string',
            'billing_email' => 'required|email',
            'billing_data' => 'nullable|array',
            'coupon_code' => 'nullable|string',
        ]);

        $user = auth()->user();

        // Get user's cart
        $cart = Cart::where('user_id', $user->id)
            ->with('cartItems.product')
            ->first();

        if (!$cart || $cart->cartItems->isEmpty()) {
            return response()->json([
                'message' => 'Cart is empty',
            ], 422);
        }

        // Calculate totals
        $totalAmount = 0;
        $orderItems = [];

        foreach ($cart->cartItems as $item) {
            $product = $item->product;

            // Check if user already owns the product
            $alreadyOwns = UserProductAccess::where('user_id', $user->id)
                ->where('product_id', $product->id)
                ->exists();

            if ($alreadyOwns) {
                return response()->json([
                    'message' => "You already own '{$product->title}'",
                ], 422);
            }

            $price = $product->is_free ? 0 : $product->price;
            $totalAmount += $price * $item->quantity;

            $orderItems[] = [
                'product_id' => $product->id,
                'price_at_purchase' => $price,
                'quantity' => $item->quantity,
            ];
        }

        // Apply coupon discount if provided
        $discountAmount = 0;
        if (!empty($validated['coupon_code'])) {
            // TODO: Implement coupon validation and discount calculation
            // $discountAmount = $this->calculateCouponDiscount($validated['coupon_code'], $totalAmount);
        }

        $finalAmount = $totalAmount - $discountAmount;

        // Generate unique order number
        $orderNumber = 'ORD-' . strtoupper(Str::random(8)) . '-' . time();

        // Create order
        $order = Order::create([
            'order_number' => $orderNumber,
            'user_id' => $user->id,
            'total_amount' => $totalAmount,
            'discount_amount' => $discountAmount,
            'final_amount' => $finalAmount,
            'status' => 'pending',
            'payment_method' => $validated['payment_method'],
            'billing_email' => $validated['billing_email'],
            'billing_data' => $validated['billing_data'] ?? null,
        ]);

        // Create order items
        foreach ($orderItems as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                ...$item,
            ]);
        }

        // Clear cart
        $cart->cartItems()->delete();

        $order->load('orderItems.product:id,title,slug,thumbnail_url');

        return response()->json([
            'message' => 'Order created successfully',
            'order' => $order,
        ], 201);
    }

    /**
     * Process payment and complete order
     */
    public function processPayment(Request $request, $orderNumber)
    {
        $validated = $request->validate([
            'payment_id' => 'required|string',
        ]);

        $order = Order::where('order_number', $orderNumber)
            ->where('user_id', auth()->id())
            ->where('status', 'pending')
            ->firstOrFail();

        // Update order status
        $order->update([
            'status' => 'completed',
            'payment_id' => $validated['payment_id'],
        ]);

        // Grant product access
        foreach ($order->orderItems as $item) {
            UserProductAccess::create([
                'user_id' => auth()->id(),
                'product_id' => $item->product_id,
                'order_id' => $order->id,
                'access_type' => 'purchase',
                'expires_at' => null, // Lifetime access
            ]);

            // Update product sales count
            $item->product->increment('total_sales');
        }

        $order->load('orderItems.product');

        return response()->json([
            'message' => 'Payment processed successfully',
            'order' => $order,
        ]);
    }

    /**
     * Cancel order (only pending orders)
     */
    public function cancel($orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)
            ->where('user_id', auth()->id())
            ->where('status', 'pending')
            ->firstOrFail();

        $order->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Order cancelled successfully',
            'order' => $order,
        ]);
    }

    // ==================== ADMIN METHODS ====================

    /**
     * Get all orders (admin)
     */
    public function adminIndex(Request $request)
    {
        $query = Order::with(['user:id,name,email', 'orderItems.product:id,title'])
            ->latest();

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Search by order number or user email
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('order_number', 'like', "%{$search}%")
                  ->orWhere('billing_email', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($q) use ($search) {
                      $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        // Date range filter
        if ($request->filled('from_date')) {
            $query->whereDate('created_at', '>=', $request->from_date);
        }
        if ($request->filled('to_date')) {
            $query->whereDate('created_at', '<=', $request->to_date);
        }

        $perPage = min($request->get('per_page', 15), 50);
        $orders = $query->paginate($perPage);

        return response()->json($orders);
    }

    /**
     * Get single order (admin)
     */
    public function adminShow($orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)
            ->with([
                'user:id,name,email,avatar',
                'orderItems.product:id,title,slug,thumbnail_url,price',
            ])
            ->firstOrFail();

        return response()->json([
            'order' => $order,
        ]);
    }

    /**
     * Update order status (admin)
     */
    public function updateStatus(Request $request, $orderNumber)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,processing,completed,cancelled,refunded',
        ]);

        $order = Order::where('order_number', $orderNumber)->firstOrFail();

        $previousStatus = $order->status;
        $order->update(['status' => $validated['status']]);

        // Handle status-specific actions
        if ($validated['status'] === 'completed' && $previousStatus !== 'completed') {
            // Grant product access if not already granted
            foreach ($order->orderItems as $item) {
                UserProductAccess::firstOrCreate([
                    'user_id' => $order->user_id,
                    'product_id' => $item->product_id,
                    'order_id' => $order->id,
                ], [
                    'access_type' => 'purchase',
                    'expires_at' => null,
                ]);
            }
        } elseif ($validated['status'] === 'refunded' && $previousStatus === 'completed') {
            // Revoke product access on refund
            UserProductAccess::where('order_id', $order->id)->delete();
        }

        return response()->json([
            'message' => 'Order status updated successfully',
            'order' => $order,
        ]);
    }

    /**
     * Get order statistics (admin)
     */
    public function statistics(Request $request)
    {
        $fromDate = $request->get('from_date', now()->startOfMonth());
        $toDate = $request->get('to_date', now());

        $stats = [
            'total_orders' => Order::whereBetween('created_at', [$fromDate, $toDate])->count(),
            'completed_orders' => Order::where('status', 'completed')
                ->whereBetween('created_at', [$fromDate, $toDate])->count(),
            'pending_orders' => Order::where('status', 'pending')
                ->whereBetween('created_at', [$fromDate, $toDate])->count(),
            'total_revenue' => Order::where('status', 'completed')
                ->whereBetween('created_at', [$fromDate, $toDate])
                ->sum('final_amount'),
            'average_order_value' => Order::where('status', 'completed')
                ->whereBetween('created_at', [$fromDate, $toDate])
                ->avg('final_amount') ?? 0,
        ];

        return response()->json($stats);
    }
}
