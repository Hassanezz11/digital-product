<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\Coupon;
use App\Models\UserProductAccess;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Get current user's cart
     */
    public function index()
    {
        $cart = $this->getOrCreateCart();

        $cart->load('cartItems.product.images');

        // Calculate totals
        $subtotal = 0;
        foreach ($cart->cartItems as $item) {
            $price = $item->product->is_free ? 0 : $item->product->price;
            $subtotal += $price * $item->quantity;
        }

        return response()->json([
            'cart' => $cart,
            'subtotal' => $subtotal,
            'item_count' => $cart->cartItems->count(),
        ]);
    }

    /**
     * Add item to cart
     */
    public function addItem(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1|max:10',
        ]);

        $product = Product::where('id', $validated['product_id'])
            ->where('status', 'published')
            ->firstOrFail();

        // Check if user already owns this product
        if (auth()->check()) {
            $alreadyOwns = UserProductAccess::where('user_id', auth()->id())
                ->where('product_id', $product->id)
                ->exists();

            if ($alreadyOwns) {
                return response()->json([
                    'message' => 'You already own this product',
                ], 422);
            }
        }

        $cart = $this->getOrCreateCart();

        // Check if item already in cart
        $existingItem = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $product->id)
            ->first();

        if ($existingItem) {
            // Digital products typically have quantity of 1
            return response()->json([
                'message' => 'Product is already in your cart',
            ], 422);
        }

        // Add new item
        CartItem::create([
            'cart_id' => $cart->id,
            'product_id' => $product->id,
            'quantity' => $validated['quantity'] ?? 1,
        ]);

        return $this->index();
    }

    /**
     * Update cart item quantity
     */
    public function updateItem(Request $request, $itemId)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1|max:10',
        ]);

        $cart = $this->getOrCreateCart();

        $item = CartItem::where('id', $itemId)
            ->where('cart_id', $cart->id)
            ->firstOrFail();

        $item->update(['quantity' => $validated['quantity']]);

        return $this->index();
    }

    /**
     * Remove item from cart
     */
    public function removeItem($itemId)
    {
        $cart = $this->getOrCreateCart();

        $item = CartItem::where('id', $itemId)
            ->where('cart_id', $cart->id)
            ->firstOrFail();

        $item->delete();

        return $this->index();
    }

    /**
     * Clear entire cart
     */
    public function clear()
    {
        $cart = $this->getOrCreateCart();
        $cart->cartItems()->delete();

        return response()->json([
            'message' => 'Cart cleared successfully',
            'cart' => $cart,
            'subtotal' => 0,
            'item_count' => 0,
        ]);
    }

    /**
     * Apply coupon to cart
     */
    public function applyCoupon(Request $request)
    {
        $validated = $request->validate([
            'coupon_code' => 'required|string',
        ]);

        $cart = $this->getOrCreateCart();
        $cart->load('cartItems.product');

        // Calculate subtotal
        $subtotal = 0;
        $productIds = [];
        foreach ($cart->cartItems as $item) {
            $price = $item->product->is_free ? 0 : $item->product->price;
            $subtotal += $price * $item->quantity;
            $productIds[] = $item->product_id;
        }

        // Find coupon
        $coupon = Coupon::where('code', strtoupper($validated['coupon_code']))
            ->where('is_active', true)
            ->first();

        if (!$coupon) {
            return response()->json([
                'message' => 'Invalid coupon code',
            ], 422);
        }

        // Check if coupon is expired
        if ($coupon->valid_until && $coupon->valid_until < now()) {
            return response()->json([
                'message' => 'This coupon has expired',
            ], 422);
        }

        // Check if coupon is not yet valid
        if ($coupon->valid_from && $coupon->valid_from > now()) {
            return response()->json([
                'message' => 'This coupon is not yet valid',
            ], 422);
        }

        // Check max uses
        if ($coupon->max_uses && $coupon->used_count >= $coupon->max_uses) {
            return response()->json([
                'message' => 'This coupon has reached its usage limit',
            ], 422);
        }

        // Check minimum order amount
        if ($coupon->min_order_amount && $subtotal < $coupon->min_order_amount) {
            return response()->json([
                'message' => "Minimum order amount for this coupon is " . number_format($coupon->min_order_amount, 2) . " MAD",
            ], 422);
        }

        // Check product restrictions
        if ($coupon->product_ids && count($coupon->product_ids) > 0) {
            $hasEligibleProduct = !empty(array_intersect($productIds, $coupon->product_ids));
            if (!$hasEligibleProduct) {
                return response()->json([
                    'message' => 'This coupon is not valid for the products in your cart',
                ], 422);
            }
        }

        // Calculate discount
        $discount = 0;
        if ($coupon->discount_type === 'percentage') {
            $discount = ($subtotal * $coupon->discount_value) / 100;
        } else {
            $discount = min($coupon->discount_value, $subtotal);
        }

        // Store coupon in cart
        $cart->update([
            'coupon_code' => $coupon->code,
            'discount_amount' => $discount,
        ]);

        return response()->json([
            'message' => 'Coupon applied successfully',
            'coupon' => [
                'code' => $coupon->code,
                'discount_type' => $coupon->discount_type,
                'discount_value' => $coupon->discount_value,
            ],
            'subtotal' => $subtotal,
            'discount' => $discount,
            'total' => $subtotal - $discount,
        ]);
    }

    /**
     * Remove coupon from cart
     */
    public function removeCoupon()
    {
        $cart = $this->getOrCreateCart();

        $cart->update([
            'coupon_code' => null,
            'discount_amount' => 0,
        ]);

        return $this->index();
    }

    /**
     * Get cart count (for header badge)
     */
    public function count()
    {
        if (!auth()->check()) {
            return response()->json(['count' => 0]);
        }

        $cart = Cart::where('user_id', auth()->id())->first();
        $count = $cart ? $cart->cartItems()->count() : 0;

        return response()->json(['count' => $count]);
    }

    /**
     * Get or create cart for current user
     */
    private function getOrCreateCart()
    {
        $userId = auth()->id();

        $cart = Cart::where('user_id', $userId)->first();

        if (!$cart) {
            $cart = Cart::create([
                'user_id' => $userId,
            ]);
        }

        return $cart;
    }
}
