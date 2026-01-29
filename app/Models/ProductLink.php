<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductLink extends Model
{
    protected $fillable = [
        'product_id',
        'title',
        'url',
        'type',
        'order_index',
    ];

    protected $casts = [
        'order_index' => 'integer',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
