<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class BlogPostController extends Controller
{
    /**
     * Get published blog posts (public)
     */
    public function index(Request $request)
    {
        $query = BlogPost::published();

        if ($request->filled('category')) {
            $query->byCategory($request->category);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        $query->with('author:id,name')
              ->orderBy('published_at', 'desc');

        $perPage = min($request->get('per_page', 10), 50);
        $posts = $query->paginate($perPage);

        return response()->json($posts);
    }

    /**
     * Get single post by slug (public)
     */
    public function show($slug)
    {
        $post = BlogPost::where('slug', $slug)
            ->published()
            ->with('author:id,name')
            ->firstOrFail();

        $post->increment('views');

        return response()->json(['post' => $post]);
    }

    /**
     * Get categories (public)
     */
    public function categories()
    {
        $categories = BlogPost::published()
            ->select('category')
            ->whereNotNull('category')
            ->groupBy('category')
            ->pluck('category');

        return response()->json(['categories' => $categories]);
    }

    /**
     * Admin: Get all posts
     */
    public function adminIndex(Request $request)
    {
        $query = BlogPost::query();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('slug', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $query->with('author:id,name')
              ->latest();

        $perPage = min($request->get('per_page', 15), 50);
        $posts = $query->paginate($perPage);

        return response()->json($posts);
    }

    /**
     * Admin: Get single post
     */
    public function adminShow($id)
    {
        $post = BlogPost::with('author:id,name')->findOrFail($id);
        return response()->json(['post' => $post]);
    }

    /**
     * Admin: Create post
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:blog_posts,slug',
            'excerpt' => 'nullable|string|max:500',
            'content' => 'required|string',
            'featured_image' => 'nullable|string',
            'category' => 'nullable|string|max:100',
            'status' => 'in:draft,published,archived',
            'published_at' => 'nullable|date',
            'tags' => 'nullable|array',
            'meta' => 'nullable|array',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title']);
            $count = BlogPost::where('slug', 'like', $validated['slug'] . '%')->count();
            if ($count > 0) {
                $validated['slug'] .= '-' . ($count + 1);
            }
        }

        $validated['author_id'] = auth()->id();

        // Default status to 'published' if not provided
        if (empty($validated['status'])) {
            $validated['status'] = 'published';
        }

        // Set published_at to now if publishing and not specified
        if ($validated['status'] === 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = now();
        }

        $post = BlogPost::create($validated);

        return response()->json([
            'message' => 'Blog post created successfully',
            'post' => $post->load('author:id,name'),
        ], 201);
    }

    /**
     * Admin: Update post
     */
    public function update(Request $request, $id)
    {
        $post = BlogPost::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:blog_posts,slug,' . $id,
            'excerpt' => 'nullable|string|max:500',
            'content' => 'sometimes|required|string',
            'featured_image' => 'nullable|string',
            'category' => 'nullable|string|max:100',
            'status' => 'in:draft,published,archived',
            'published_at' => 'nullable|date',
            'tags' => 'nullable|array',
            'meta' => 'nullable|array',
        ]);

        if (isset($validated['status']) && $validated['status'] === 'published'
            && $post->status !== 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = now();
        }

        $post->update($validated);

        return response()->json([
            'message' => 'Blog post updated successfully',
            'post' => $post->load('author:id,name'),
        ]);
    }

    /**
     * Admin: Delete post
     */
    public function destroy($id)
    {
        $post = BlogPost::findOrFail($id);
        $post->delete();

        return response()->json([
            'message' => 'Blog post deleted successfully',
        ]);
    }

    /**
     * Admin: Upload image
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $path = $request->file('image')->store('blog', 'public');

        return response()->json([
            'url' => Storage::url($path),
            'path' => $path,
        ]);
    }
}
