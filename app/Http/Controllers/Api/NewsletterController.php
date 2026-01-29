<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;

class NewsletterController extends Controller
{
    public function subscribe(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $existing = NewsletterSubscriber::where('email', $validated['email'])->first();

        if ($existing) {
            if ($existing->is_active) {
                return response()->json([
                    'message' => 'You are already subscribed to our newsletter.',
                ], 409);
            }

            $existing->update(['is_active' => true]);

            return response()->json([
                'message' => 'Welcome back! You have been re-subscribed.',
            ]);
        }

        NewsletterSubscriber::create([
            'email' => $validated['email'],
        ]);

        return response()->json([
            'message' => 'Successfully subscribed to our newsletter!',
        ], 201);
    }

    /**
     * Admin: Get all subscribers
     */
    public function adminIndex(Request $request)
    {
        $query = NewsletterSubscriber::query();

        if ($request->filled('search')) {
            $query->where('email', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $query->latest();

        $perPage = min($request->get('per_page', 15), 50);
        $subscribers = $query->paginate($perPage);

        return response()->json($subscribers);
    }

    /**
     * Admin: Toggle subscriber status
     */
    public function toggleActive($id)
    {
        $subscriber = NewsletterSubscriber::findOrFail($id);
        $subscriber->update(['is_active' => !$subscriber->is_active]);

        return response()->json([
            'message' => 'Subscriber status updated',
            'subscriber' => $subscriber,
        ]);
    }

    /**
     * Admin: Delete subscriber
     */
    public function destroy($id)
    {
        $subscriber = NewsletterSubscriber::findOrFail($id);
        $subscriber->delete();

        return response()->json([
            'message' => 'Subscriber deleted successfully',
        ]);
    }

    /**
     * Admin: Export subscribers
     */
    public function export(Request $request)
    {
        $query = NewsletterSubscriber::query();

        if ($request->boolean('active_only', true)) {
            $query->where('is_active', true);
        }

        $subscribers = $query->pluck('email');

        return response()->json([
            'emails' => $subscribers,
            'count' => $subscribers->count(),
        ]);
    }
}
