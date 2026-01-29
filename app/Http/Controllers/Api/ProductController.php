<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Get all products (public)
     */
    public function index(Request $request)
    {
        $query = Product::query();

        // Only show published products for public
        if (!auth()->check() || auth()->user()->role !== 'admin') {
            $query->where('status', 'published');
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter by category
        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        // Filter by type
        if ($request->filled('type')) {
            $query->where('product_type', $request->type);
        }

        // Filter by price range
        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        // Filter free products
        if ($request->boolean('is_free')) {
            $query->where('is_free', true);
        }

        // Sorting
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');

        $allowedSorts = ['created_at', 'price', 'title', 'rating_avg', 'total_sales'];
        if (in_array($sortBy, $allowedSorts)) {
            $query->orderBy($sortBy, $sortOrder === 'asc' ? 'asc' : 'desc');
        }

        // Include relationships
        $query->with(['category:id,name,slug', 'images', 'instructor:id,name']);

        // Pagination
        $perPage = min($request->get('per_page', 12), 50);
        $products = $query->paginate($perPage);

        return response()->json($products);
    }

    /**
     * Get single product by slug (public)
     */
    public function show($slug)
    {
        $product = Product::where('slug', $slug)
            ->where('status', 'published')
            ->with([
                'category:id,name,slug',
                'instructor:id,name',
                'images',
                'reviews' => function ($q) {
                    $q->where('is_approved', true)
                      ->with('user:id,name')
                      ->latest()
                      ->limit(10);
                },
            ])
            ->withCount(['reviews' => function ($q) {
                $q->where('is_approved', true);
            }])
            ->firstOrFail();

        return response()->json([
            'product' => $product,
        ]);
    }

    /**
     * Get featured products (public)
     */
    public function featured()
    {
        $products = Product::where('status', 'published')
            ->orderBy('total_sales', 'desc')
            ->with(['category:id,name,slug', 'images'])
            ->limit(8)
            ->get();

        return response()->json([
            'products' => $products,
        ]);
    }

    /**
     * Get related products (public)
     */
    public function related($slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();

        $related = Product::where('status', 'published')
            ->where('id', '!=', $product->id)
            ->where('category_id', $product->category_id)
            ->with(['category:id,name,slug', 'images'])
            ->limit(4)
            ->get();

        return response()->json([
            'products' => $related,
        ]);
    }

    /**
     * Create new product (admin only)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:products,slug',
            'description' => 'required|string',
            'short_description' => 'nullable|string|max:500',
            'price' => 'required|numeric|min:0',
            'is_free' => 'boolean',
            'product_type' => 'required|in:ebook,course,ai_agent,template,software,subscription',
            'category_id' => 'required|exists:categories,id',
            'thumbnail_url' => 'nullable|string',
            'preview_url' => 'nullable|string',
            'status' => 'in:draft,published,archived',
            'requirements' => 'nullable|array',
            'learning_points' => 'nullable|array',
            'metadata' => 'nullable|array',
            'images' => 'nullable|array',
            'images.*.image_url' => 'required|string',
            'images.*.alt_text' => 'nullable|string',
            'images.*.is_primary' => 'boolean',
        ]);

        // Generate slug if not provided
        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']);
            $count = Product::where('slug', 'like', $validated['slug'] . '%')->count();
            if ($count > 0) {
                $validated['slug'] .= '-' . ($count + 1);
            }
        }

        // Default status to 'published' if not provided
        if (empty($validated['status'])) {
            $validated['status'] = 'published';
        }

        // Set instructor_id to current admin
        $validated['instructor_id'] = auth()->id();

        // Extract images before creating product
        $images = $validated['images'] ?? [];
        unset($validated['images']);

        $product = Product::create($validated);

        // Create product images
        foreach ($images as $index => $image) {
            ProductImage::create([
                'product_id' => $product->id,
                'image_url' => $image['image_url'],
                'alt_text' => $image['alt_text'] ?? null,
                'is_primary' => $image['is_primary'] ?? ($index === 0),
                'order_index' => $index,
            ]);
        }

        $product->load('images', 'category');

        return response()->json([
            'message' => 'Product created successfully',
            'product' => $product,
        ], 201);
    }

    /**
     * Update product (admin only)
     */
    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:products,slug,' . $id,
            'description' => 'sometimes|required|string',
            'short_description' => 'nullable|string|max:500',
            'price' => 'sometimes|numeric|min:0',
            'is_free' => 'boolean',
            'product_type' => 'sometimes|in:ebook,course,ai_agent,template,software,subscription',
            'category_id' => 'sometimes|exists:categories,id',
            'thumbnail_url' => 'nullable|string',
            'preview_url' => 'nullable|string',
            'status' => 'in:draft,published,archived',
            'requirements' => 'nullable|array',
            'learning_points' => 'nullable|array',
            'metadata' => 'nullable|array',
            'images' => 'nullable|array',
            'images.*.id' => 'nullable|exists:product_images,id',
            'images.*.image_url' => 'required|string',
            'images.*.alt_text' => 'nullable|string',
            'images.*.is_primary' => 'boolean',
        ]);

        // Handle images if provided
        if (isset($validated['images'])) {
            $images = $validated['images'];
            unset($validated['images']);

            // Get existing image IDs
            $existingIds = $product->images->pluck('id')->toArray();
            $newIds = array_filter(array_column($images, 'id'));

            // Delete removed images
            $toDelete = array_diff($existingIds, $newIds);
            ProductImage::whereIn('id', $toDelete)->delete();

            // Update or create images
            foreach ($images as $index => $image) {
                if (!empty($image['id'])) {
                    ProductImage::where('id', $image['id'])->update([
                        'image_url' => $image['image_url'],
                        'alt_text' => $image['alt_text'] ?? null,
                        'is_primary' => $image['is_primary'] ?? false,
                        'order_index' => $index,
                    ]);
                } else {
                    ProductImage::create([
                        'product_id' => $product->id,
                        'image_url' => $image['image_url'],
                        'alt_text' => $image['alt_text'] ?? null,
                        'is_primary' => $image['is_primary'] ?? false,
                        'order_index' => $index,
                    ]);
                }
            }
        }

        $product->update($validated);
        $product->load('images', 'category');

        return response()->json([
            'message' => 'Product updated successfully',
            'product' => $product,
        ]);
    }

    /**
     * Delete product (admin only)
     */
    public function destroy($id)
    {
        $product = Product::findOrFail($id);

        // Check if product has orders
        if ($product->orderItems()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete product with existing orders. Consider archiving instead.',
            ], 422);
        }

        // Delete associated images
        $product->images()->delete();

        // Delete product
        $product->delete();

        return response()->json([
            'message' => 'Product deleted successfully',
        ]);
    }

    /**
     * Upload product image (admin only)
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $path = $request->file('image')->store('products', 'public');

        return response()->json([
            'url' => url(Storage::url($path)),
            'path' => $path,
        ]);
    }

    /**
     * Get single product for admin (any status)
     */
    public function adminShow($id)
    {
        $product = Product::with(['category:id,name,slug', 'images', 'instructor:id,name'])
            ->findOrFail($id);

        return response()->json([
            'product' => $product,
        ]);
    }

    /**
     * Get admin product list
     */
    public function adminIndex(Request $request)
    {
        $query = Product::query();

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('slug', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filter by category
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by product type
        if ($request->filled('product_type')) {
            $query->where('product_type', $request->product_type);
        }

        $query->with(['category:id,name', 'images'])
              ->withCount('reviews')
              ->latest();

        $perPage = min($request->get('per_page', 15), 50);
        $products = $query->paginate($perPage);

        return response()->json($products);
    }
}
