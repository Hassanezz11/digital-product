<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = [
        'key',
        'value',
        'type',
        'group',
        'label',
    ];

    // Get a setting value by key
    public static function get(string $key, $default = null)
    {
        $setting = static::where('key', $key)->first();

        if (!$setting) {
            return $default;
        }

        // Parse JSON values
        if ($setting->type === 'json') {
            return json_decode($setting->value, true) ?? $default;
        }

        return $setting->value ?? $default;
    }

    // Set a setting value
    public static function set(string $key, $value, string $type = 'text', string $group = 'general', string $label = null)
    {
        // Convert arrays to JSON
        if (is_array($value)) {
            $value = json_encode($value);
            $type = 'json';
        }

        return static::updateOrCreate(
            ['key' => $key],
            [
                'value' => $value,
                'type' => $type,
                'group' => $group,
                'label' => $label ?? $key,
            ]
        );
    }

    // Get all settings by group
    public static function getGroup(string $group)
    {
        return static::where('group', $group)->get()->pluck('value', 'key');
    }

    // Scopes
    public function scopeByGroup($query, string $group)
    {
        return $query->where('group', $group);
    }
}
