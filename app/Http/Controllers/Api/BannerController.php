<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BannerController extends Controller
{
    /**
     * Get active banners (public)
     */
    public function index()
    {
        $banners = Banner::where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('start_date')
                  ->orWhere('start_date', '<=', now());
            })
            ->where(function ($q) {
                $q->whereNull('end_date')
                  ->orWhere('end_date', '>=', now());
            })
            ->orderBy('order_index')
            ->get();

        // Ensure image URLs are absolute
        $banners->transform(function ($banner) {
            if ($banner->image_url && !str_starts_with($banner->image_url, 'http')) {
                $banner->image_url = url($banner->image_url);
            }
            return $banner;
        });

        return response()->json([
            'banners' => $banners,
        ]);
    }

    // ==================== ADMIN METHODS ====================

    /**
     * Get all banners (admin)
     */
    public function adminIndex(Request $request)
    {
        $query = Banner::query();

        // Filter by active status
        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $query->orderBy('order_index');

        $banners = $query->get();

        return response()->json([
            'banners' => $banners,
        ]);
    }

    /**
     * Get single banner (admin)
     */
    public function show($id)
    {
        $banner = Banner::findOrFail($id);

        return response()->json([
            'banner' => $banner,
        ]);
    }

    /**
     * Create banner (admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:500',
            'image_url' => 'required|string',
            'button_text' => 'nullable|string|max:100',
            'button_url' => 'nullable|string|max:500',
            'is_active' => 'boolean',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'order_index' => 'integer',
        ]);

        // Set default order_index if not provided
        if (!isset($validated['order_index'])) {
            $maxOrder = Banner::max('order_index') ?? 0;
            $validated['order_index'] = $maxOrder + 1;
        }

        $banner = Banner::create($validated);

        return response()->json([
            'message' => 'Banner created successfully',
            'banner' => $banner,
        ], 201);
    }

    /**
     * Update banner (admin)
     */
    public function update(Request $request, $id)
    {
        $banner = Banner::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'subtitle' => 'nullable|string|max:500',
            'image_url' => 'sometimes|required|string',
            'button_text' => 'nullable|string|max:100',
            'button_url' => 'nullable|string|max:500',
            'is_active' => 'boolean',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'order_index' => 'integer',
        ]);

        $banner->update($validated);

        return response()->json([
            'message' => 'Banner updated successfully',
            'banner' => $banner,
        ]);
    }

    /**
     * Delete banner (admin)
     */
    public function destroy($id)
    {
        $banner = Banner::findOrFail($id);
        $banner->delete();

        return response()->json([
            'message' => 'Banner deleted successfully',
        ]);
    }

    /**
     * Upload banner image (admin)
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $path = $request->file('image')->store('banners', 'public');

        return response()->json([
            'url' => url(Storage::url($path)),
            'path' => $path,
        ]);
    }

    /**
     * Reorder banners (admin)
     */
    public function reorder(Request $request)
    {
        $validated = $request->validate([
            'banners' => 'required|array',
            'banners.*.id' => 'required|exists:banners,id',
            'banners.*.order_index' => 'required|integer',
        ]);

        foreach ($validated['banners'] as $item) {
            Banner::where('id', $item['id'])->update(['order_index' => $item['order_index']]);
        }

        return response()->json([
            'message' => 'Banners reordered successfully',
        ]);
    }

    /**
     * Toggle banner active status (admin)
     */
    public function toggleActive($id)
    {
        $banner = Banner::findOrFail($id);
        $banner->update(['is_active' => !$banner->is_active]);

        return response()->json([
            'message' => $banner->is_active ? 'Banner activated' : 'Banner deactivated',
            'banner' => $banner,
        ]);
    }
}
