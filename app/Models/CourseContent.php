<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CourseContent extends Model
{
    protected $table = 'course_content';

    protected $fillable = [
        'product_id',
        'title',
        'description',
        'content_url',
        'content_type',
        'duration_minutes',
        'is_preview',
        'order_index',
    ];

    protected $casts = [
        'duration_minutes' => 'integer',
        'is_preview' => 'boolean',
        'order_index' => 'integer',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
