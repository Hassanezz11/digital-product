<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use App\Models\Product;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    /**
     * Get user's wishlist
     */
    public function index()
    {
        $wishlists = Wishlist::where('user_id', auth()->id())
            ->with(['product' => function ($q) {
                $q->select('id', 'title', 'slug', 'price', 'is_free', 'thumbnail_url', 'product_type', 'rating_avg', 'status')
                  ->withCount('reviews')
                  ->with('images:id,product_id,image_url,is_primary');
            }])
            ->latest()
            ->get();

        return response()->json([
            'wishlists' => $wishlists,
            'count' => $wishlists->count(),
        ]);
    }

    /**
     * Add product to wishlist
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $product = Product::where('id', $validated['product_id'])
            ->where('status', 'published')
            ->firstOrFail();

        // Check if already in wishlist
        $existing = Wishlist::where('user_id', auth()->id())
            ->where('product_id', $product->id)
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'Product is already in your wishlist',
                'wishlist' => $existing,
            ], 422);
        }

        $wishlist = Wishlist::create([
            'user_id' => auth()->id(),
            'product_id' => $product->id,
        ]);

        $wishlist->load('product');

        return response()->json([
            'message' => 'Product added to wishlist',
            'wishlist' => $wishlist,
        ], 201);
    }

    /**
     * Remove product from wishlist
     */
    public function destroy($productId)
    {
        $wishlist = Wishlist::where('user_id', auth()->id())
            ->where('product_id', $productId)
            ->first();

        if (!$wishlist) {
            return response()->json([
                'message' => 'Product not found in wishlist',
            ], 404);
        }

        $wishlist->delete();

        return response()->json([
            'message' => 'Product removed from wishlist',
        ]);
    }

    /**
     * Check if product is in wishlist
     */
    public function check($productId)
    {
        $inWishlist = Wishlist::where('user_id', auth()->id())
            ->where('product_id', $productId)
            ->exists();

        return response()->json([
            'in_wishlist' => $inWishlist,
        ]);
    }

    /**
     * Toggle wishlist (add if not exists, remove if exists)
     */
    public function toggle(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $existing = Wishlist::where('user_id', auth()->id())
            ->where('product_id', $validated['product_id'])
            ->first();

        if ($existing) {
            $existing->delete();
            return response()->json([
                'message' => 'Product removed from wishlist',
                'in_wishlist' => false,
            ]);
        }

        $wishlist = Wishlist::create([
            'user_id' => auth()->id(),
            'product_id' => $validated['product_id'],
        ]);

        return response()->json([
            'message' => 'Product added to wishlist',
            'in_wishlist' => true,
            'wishlist' => $wishlist,
        ], 201);
    }

    /**
     * Get wishlist count
     */
    public function count()
    {
        $count = Wishlist::where('user_id', auth()->id())->count();

        return response()->json([
            'count' => $count,
        ]);
    }

    /**
     * Move item from wishlist to cart
     */
    public function moveToCart(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $wishlist = Wishlist::where('user_id', auth()->id())
            ->where('product_id', $validated['product_id'])
            ->first();

        if (!$wishlist) {
            return response()->json([
                'message' => 'Product not found in wishlist',
            ], 404);
        }

        // Add to cart using CartController logic
        $cartController = new CartController();
        $cartRequest = new Request(['product_id' => $validated['product_id']]);
        $cartRequest->setUserResolver(function () {
            return auth()->user();
        });

        try {
            $cartResponse = $cartController->addItem($cartRequest);

            // If successfully added to cart, remove from wishlist
            if ($cartResponse->getStatusCode() === 200 || $cartResponse->getStatusCode() === 201) {
                $wishlist->delete();
                return response()->json([
                    'message' => 'Product moved to cart',
                    'cart' => json_decode($cartResponse->getContent(), true),
                ]);
            }

            return $cartResponse;
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Clear entire wishlist
     */
    public function clear()
    {
        Wishlist::where('user_id', auth()->id())->delete();

        return response()->json([
            'message' => 'Wishlist cleared successfully',
        ]);
    }
}
