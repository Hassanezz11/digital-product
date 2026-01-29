<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageMail;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactMessageController extends Controller
{
    /**
     * Get user's contact messages
     */
    public function index(Request $request)
    {
        $query = ContactMessage::where('user_id', auth()->id())
            ->latest();

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $perPage = min($request->get('per_page', 10), 50);
        $messages = $query->paginate($perPage);

        return response()->json($messages);
    }

    /**
     * Get single message
     */
    public function show($id)
    {
        $message = ContactMessage::where('id', $id)
            ->where('user_id', auth()->id())
            ->firstOrFail();

        return response()->json([
            'message' => $message,
        ]);
    }

    /**
     * Submit a contact message (authenticated users only)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        $contactMessage = ContactMessage::create([
            'user_id' => auth()->id(),
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'status' => 'unread',
        ]);

        // Send email notification
        try {
            $user = auth()->user();
            Mail::to('hhs192021@gmail.com')
                ->send(new ContactMessageMail($contactMessage, $user->name, $user->email));
        } catch (\Exception $e) {
            \Log::error('Failed to send contact email: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Message sent successfully',
            'contact_message' => $contactMessage,
        ], 201);
    }

    // ==================== ADMIN METHODS ====================

    /**
     * Get all contact messages (admin)
     */
    public function adminIndex(Request $request)
    {
        $query = ContactMessage::with('user:id,name,email')
            ->latest();

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('subject', 'like', "%{$search}%")
                  ->orWhere('message', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($q) use ($search) {
                      $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        $perPage = min($request->get('per_page', 15), 50);
        $messages = $query->paginate($perPage);

        return response()->json($messages);
    }

    /**
     * Get single message (admin)
     */
    public function adminShow($id)
    {
        $message = ContactMessage::with('user:id,name,email')
            ->findOrFail($id);

        // Mark as read if unread
        if ($message->status === 'unread') {
            $message->update(['status' => 'read']);
        }

        return response()->json([
            'message' => $message,
        ]);
    }

    /**
     * Reply to message (admin)
     */
    public function reply(Request $request, $id)
    {
        $validated = $request->validate([
            'admin_reply' => 'required|string|max:5000',
        ]);

        $message = ContactMessage::findOrFail($id);

        $message->update([
            'admin_reply' => $validated['admin_reply'],
            'status' => 'replied',
            'replied_at' => now(),
        ]);

        // TODO: Send email notification to user about the reply

        return response()->json([
            'message' => 'Reply sent successfully',
            'contact_message' => $message,
        ]);
    }

    /**
     * Update message status (admin)
     */
    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:unread,read,replied,archived',
        ]);

        $message = ContactMessage::findOrFail($id);
        $message->update(['status' => $validated['status']]);

        return response()->json([
            'message' => 'Status updated successfully',
            'contact_message' => $message,
        ]);
    }

    /**
     * Delete message (admin)
     */
    public function destroy($id)
    {
        $message = ContactMessage::findOrFail($id);
        $message->delete();

        return response()->json([
            'message' => 'Message deleted successfully',
        ]);
    }

    /**
     * Get message statistics (admin)
     */
    public function statistics()
    {
        $stats = [
            'total' => ContactMessage::count(),
            'unread' => ContactMessage::where('status', 'unread')->count(),
            'read' => ContactMessage::where('status', 'read')->count(),
            'replied' => ContactMessage::where('status', 'replied')->count(),
            'archived' => ContactMessage::where('status', 'archived')->count(),
        ];

        return response()->json($stats);
    }
}
