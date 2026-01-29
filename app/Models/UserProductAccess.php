<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserProductAccess extends Model
{
    protected $table = 'user_product_access';

    protected $fillable = [
        'user_id',
        'product_id',
        'order_item_id',
        'access_granted_at',
        'expires_at',
        'progress_data',
    ];

    protected $casts = [
        'access_granted_at' => 'datetime',
        'expires_at' => 'datetime',
        'progress_data' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function orderItem(): BelongsTo
    {
        return $this->belongsTo(OrderItem::class);
    }
}
