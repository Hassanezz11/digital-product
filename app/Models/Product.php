<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'description',
        'short_description',
        'price',
        'is_free',
        'product_type',
        'category_id',
        'instructor_id',
        'thumbnail_url',
        'preview_url',
        'status',
        'rating_avg',
        'total_sales',
        'requirements',
        'learning_points',
        'metadata',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_free' => 'boolean',
        'rating_avg' => 'decimal:2',
        'total_sales' => 'integer',
        'requirements' => 'array',
        'learning_points' => 'array',
        'metadata' => 'array',
    ];

    // Accessor to ensure thumbnail_url is always absolute
    public function getThumbnailUrlAttribute($value)
    {
        if ($value && !str_starts_with($value, 'http')) {
            return url($value);
        }
        return $value;
    }

    // Accessor to ensure preview_url is always absolute
    public function getPreviewUrlAttribute($value)
    {
        if ($value && !str_starts_with($value, 'http')) {
            return url($value);
        }
        return $value;
    }

    // Relationships
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    public function links(): HasMany
    {
        return $this->hasMany(ProductLink::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('order_index');
    }

    public function primaryImage()
    {
        return $this->hasOne(ProductImage::class)->where('is_primary', true);
    }

    public function courseContent(): HasMany
    {
        return $this->hasMany(CourseContent::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function userAccess(): HasMany
    {
        return $this->hasMany(UserProductAccess::class);
    }

    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }
}
