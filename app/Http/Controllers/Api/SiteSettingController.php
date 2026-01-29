<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;

class SiteSettingController extends Controller
{
    /**
     * Get public site settings
     */
    public function index()
    {
        $settings = SiteSetting::whereIn('group', ['general', 'about', 'social'])
            ->pluck('value', 'key');

        return response()->json([
            'settings' => $settings,
        ]);
    }

    /**
     * Get about page content (public)
     */
    public function about()
    {
        $aboutSettings = SiteSetting::where('group', 'about')
            ->pluck('value', 'key');

        return response()->json([
            'about' => $aboutSettings,
        ]);
    }

    /**
     * Get settings by group (public for some groups)
     */
    public function byGroup($group)
    {
        $publicGroups = ['general', 'about', 'social'];

        if (!in_array($group, $publicGroups) && (!auth()->check() || auth()->user()->role !== 'admin')) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        $settings = SiteSetting::where('group', $group)
            ->get(['key', 'value', 'type', 'label']);

        return response()->json([
            'settings' => $settings,
        ]);
    }

    // ==================== ADMIN METHODS ====================

    /**
     * Get all settings (admin)
     */
    public function adminIndex(Request $request)
    {
        $query = SiteSetting::query();

        // Filter by group
        if ($request->filled('group')) {
            $query->where('group', $request->group);
        }

        $settings = $query->orderBy('group')->orderBy('key')->get();

        // Group settings by group
        $grouped = $settings->groupBy('group');

        return response()->json([
            'settings' => $grouped,
        ]);
    }

    /**
     * Get single setting (admin)
     */
    public function show($key)
    {
        $setting = SiteSetting::where('key', $key)->firstOrFail();

        return response()->json([
            'setting' => $setting,
        ]);
    }

    /**
     * Create or update a setting (admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'key' => 'required|string|max:255',
            'value' => 'nullable',
            'type' => 'in:text,textarea,number,boolean,json,image',
            'group' => 'string|max:50',
            'label' => 'nullable|string|max:255',
        ]);

        $setting = SiteSetting::updateOrCreate(
            ['key' => $validated['key']],
            [
                'value' => $validated['value'],
                'type' => $validated['type'] ?? 'text',
                'group' => $validated['group'] ?? 'general',
                'label' => $validated['label'] ?? null,
            ]
        );

        return response()->json([
            'message' => 'Setting saved successfully',
            'setting' => $setting,
        ]);
    }

    /**
     * Update multiple settings at once (admin)
     */
    public function bulkUpdate(Request $request)
    {
        $validated = $request->validate([
            'settings' => 'required|array',
            'settings.*.key' => 'required|string',
            'settings.*.value' => 'nullable',
        ]);

        foreach ($validated['settings'] as $item) {
            SiteSetting::where('key', $item['key'])
                ->update(['value' => $item['value']]);
        }

        return response()->json([
            'message' => 'Settings updated successfully',
        ]);
    }

    /**
     * Delete a setting (admin)
     */
    public function destroy($key)
    {
        $setting = SiteSetting::where('key', $key)->firstOrFail();
        $setting->delete();

        return response()->json([
            'message' => 'Setting deleted successfully',
        ]);
    }

    /**
     * Initialize default settings (admin)
     */
    public function initDefaults()
    {
        $defaults = [
            // General
            ['key' => 'site_name', 'value' => 'DigitalMarket', 'type' => 'text', 'group' => 'general', 'label' => 'Site Name'],
            ['key' => 'site_tagline', 'value' => 'Your Digital Products Marketplace', 'type' => 'text', 'group' => 'general', 'label' => 'Tagline'],
            ['key' => 'contact_email', 'value' => 'contact@digitalmarket.com', 'type' => 'text', 'group' => 'general', 'label' => 'Contact Email'],

            // About - Hero Section
            ['key' => 'hero_title', 'value' => 'About DigitalMarket', 'type' => 'text', 'group' => 'about', 'label' => 'Hero Title'],
            ['key' => 'hero_subtitle', 'value' => 'Empowering creators and learners worldwide', 'type' => 'text', 'group' => 'about', 'label' => 'Hero Subtitle'],
            ['key' => 'hero_description', 'value' => 'We are a leading digital marketplace connecting creators with millions of learners and professionals seeking to enhance their skills and grow their businesses.', 'type' => 'textarea', 'group' => 'about', 'label' => 'Hero Description'],

            // About - Mission & Vision
            ['key' => 'mission_title', 'value' => 'Our Mission', 'type' => 'text', 'group' => 'about', 'label' => 'Mission Title'],
            ['key' => 'mission_description', 'value' => 'To democratize access to quality digital education and tools, making it possible for anyone, anywhere, to learn new skills and achieve their goals.', 'type' => 'textarea', 'group' => 'about', 'label' => 'Mission Description'],
            ['key' => 'vision_title', 'value' => 'Our Vision', 'type' => 'text', 'group' => 'about', 'label' => 'Vision Title'],
            ['key' => 'vision_description', 'value' => 'A world where knowledge has no boundaries, and every creator can share their expertise with a global audience.', 'type' => 'textarea', 'group' => 'about', 'label' => 'Vision Description'],

            // About - Story
            ['key' => 'story_title', 'value' => 'Our Story', 'type' => 'text', 'group' => 'about', 'label' => 'Story Title'],
            ['key' => 'story_content', 'value' => 'DigitalMarket was founded in 2024 with a simple idea: make quality digital products accessible to everyone. What started as a small platform has grown into a thriving marketplace with thousands of products across multiple categories.', 'type' => 'textarea', 'group' => 'about', 'label' => 'Story Content'],

            // Social
            ['key' => 'social_facebook', 'value' => '', 'type' => 'text', 'group' => 'social', 'label' => 'Facebook URL'],
            ['key' => 'social_twitter', 'value' => '', 'type' => 'text', 'group' => 'social', 'label' => 'Twitter URL'],
            ['key' => 'social_instagram', 'value' => '', 'type' => 'text', 'group' => 'social', 'label' => 'Instagram URL'],
            ['key' => 'social_linkedin', 'value' => '', 'type' => 'text', 'group' => 'social', 'label' => 'LinkedIn URL'],
            ['key' => 'social_youtube', 'value' => '', 'type' => 'text', 'group' => 'social', 'label' => 'YouTube URL'],
        ];

        foreach ($defaults as $default) {
            SiteSetting::firstOrCreate(
                ['key' => $default['key']],
                $default
            );
        }

        return response()->json([
            'message' => 'Default settings initialized',
        ]);
    }
}
