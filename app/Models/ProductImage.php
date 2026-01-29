<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductImage extends Model
{
    protected $fillable = [
        'product_id',
        'image_url',
        'alt_text',
        'is_primary',
        'order_index',
    ];

    protected $casts = [
        'is_primary' => 'boolean',
        'order_index' => 'integer',
    ];

    // Accessor to ensure image_url is always absolute
    public function getImageUrlAttribute($value)
    {
        if ($value && !str_starts_with($value, 'http')) {
            return url($value);
        }
        return $value;
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
