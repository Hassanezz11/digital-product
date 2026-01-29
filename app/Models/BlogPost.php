<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogPost extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'featured_image',
        'category',
        'author_id',
        'status',
        'published_at',
        'views',
        'tags',
        'meta',
    ];

    protected $casts = [
        'published_at' => 'datetime',
        'views' => 'integer',
        'tags' => 'array',
        'meta' => 'array',
    ];

    // Accessor to ensure featured_image URL is absolute
    public function getFeaturedImageAttribute($value)
    {
        if ($value && !str_starts_with($value, 'http')) {
            return url($value);
        }
        return $value;
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published')
            ->where('published_at', '<=', now());
    }

    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }
}
