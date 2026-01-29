<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\Product;
use App\Models\UserProductAccess;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    /**
     * Get reviews for a product (public)
     */
    public function index(Request $request, $productSlug)
    {
        $product = Product::where('slug', $productSlug)->firstOrFail();

        $query = Review::where('product_id', $product->id)
            ->where('is_approved', true)
            ->with('user:id,name,avatar')
            ->latest();

        // Filter by rating
        if ($request->filled('rating')) {
            $query->where('rating', $request->rating);
        }

        $perPage = min($request->get('per_page', 10), 50);
        $reviews = $query->paginate($perPage);

        // Get rating distribution
        $ratingDistribution = Review::where('product_id', $product->id)
            ->where('is_approved', true)
            ->selectRaw('rating, COUNT(*) as count')
            ->groupBy('rating')
            ->pluck('count', 'rating')
            ->toArray();

        return response()->json([
            'reviews' => $reviews,
            'rating_distribution' => $ratingDistribution,
            'average_rating' => $product->rating_avg,
            'total_reviews' => array_sum($ratingDistribution),
        ]);
    }

    /**
     * Create a review (authenticated users who purchased the product)
     */
    public function store(Request $request, $productSlug)
    {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $product = Product::where('slug', $productSlug)->firstOrFail();
        $user = auth()->user();

        // Check if user has purchased/has access to the product
        $hasAccess = UserProductAccess::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->exists();

        if (!$hasAccess && !$product->is_free) {
            return response()->json([
                'message' => 'You must purchase this product before leaving a review',
            ], 403);
        }

        // Check if user already reviewed this product
        $existingReview = Review::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->first();

        if ($existingReview) {
            return response()->json([
                'message' => 'You have already reviewed this product',
            ], 422);
        }

        // Create review
        $review = Review::create([
            'user_id' => $user->id,
            'product_id' => $product->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'] ?? null,
            'is_approved' => true, // Auto-approve, or set to false for moderation
        ]);

        // Update product average rating
        $this->updateProductRating($product);

        $review->load('user:id,name,avatar');

        return response()->json([
            'message' => 'Review submitted successfully',
            'review' => $review,
        ], 201);
    }

    /**
     * Update own review
     */
    public function update(Request $request, $reviewId)
    {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $review = Review::where('id', $reviewId)
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $review->update([
            'rating' => $validated['rating'],
            'comment' => $validated['comment'] ?? null,
        ]);

        // Update product average rating
        $this->updateProductRating($review->product);

        $review->load('user:id,name,avatar');

        return response()->json([
            'message' => 'Review updated successfully',
            'review' => $review,
        ]);
    }

    /**
     * Delete own review
     */
    public function destroy($reviewId)
    {
        $review = Review::where('id', $reviewId)
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $product = $review->product;
        $review->delete();

        // Update product average rating
        $this->updateProductRating($product);

        return response()->json([
            'message' => 'Review deleted successfully',
        ]);
    }

    /**
     * Check if user can review a product
     */
    public function canReview($productSlug)
    {
        $product = Product::where('slug', $productSlug)->firstOrFail();
        $user = auth()->user();

        // Check if already reviewed
        $hasReviewed = Review::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->exists();

        if ($hasReviewed) {
            return response()->json([
                'can_review' => false,
                'reason' => 'already_reviewed',
            ]);
        }

        // Check if has access (purchased or free product)
        $hasAccess = UserProductAccess::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->exists();

        if (!$hasAccess && !$product->is_free) {
            return response()->json([
                'can_review' => false,
                'reason' => 'not_purchased',
            ]);
        }

        return response()->json([
            'can_review' => true,
        ]);
    }

    // ==================== ADMIN METHODS ====================

    /**
     * Get all reviews (admin)
     */
    public function adminIndex(Request $request)
    {
        $query = Review::with(['user:id,name,email', 'product:id,title,slug'])
            ->latest();

        // Filter by approval status
        if ($request->filled('is_approved')) {
            $query->where('is_approved', $request->boolean('is_approved'));
        }

        // Filter by rating
        if ($request->filled('rating')) {
            $query->where('rating', $request->rating);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('comment', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($q) use ($search) {
                      $q->where('name', 'like', "%{$search}%");
                  })
                  ->orWhereHas('product', function ($q) use ($search) {
                      $q->where('title', 'like', "%{$search}%");
                  });
            });
        }

        $perPage = min($request->get('per_page', 15), 50);
        $reviews = $query->paginate($perPage);

        return response()->json($reviews);
    }

    /**
     * Approve/reject review (admin)
     */
    public function updateApproval(Request $request, $reviewId)
    {
        $validated = $request->validate([
            'is_approved' => 'required|boolean',
        ]);

        $review = Review::findOrFail($reviewId);
        $review->update(['is_approved' => $validated['is_approved']]);

        // Update product average rating
        $this->updateProductRating($review->product);

        return response()->json([
            'message' => $validated['is_approved'] ? 'Review approved' : 'Review rejected',
            'review' => $review,
        ]);
    }

    /**
     * Delete review (admin)
     */
    public function adminDestroy($reviewId)
    {
        $review = Review::findOrFail($reviewId);
        $product = $review->product;

        $review->delete();

        // Update product average rating
        $this->updateProductRating($product);

        return response()->json([
            'message' => 'Review deleted successfully',
        ]);
    }

    /**
     * Update product's average rating
     */
    private function updateProductRating(Product $product)
    {
        $avgRating = Review::where('product_id', $product->id)
            ->where('is_approved', true)
            ->avg('rating');

        $product->update([
            'rating_avg' => round($avgRating ?? 0, 2),
        ]);
    }
}
