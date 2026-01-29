<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_product_access', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->foreignId('order_item_id')->nullable()->constrained('order_items')->onDelete('set null');
            $table->timestamp('access_granted_at')->useCurrent();
            $table->timestamp('expires_at')->nullable(); // For subscriptions
            $table->json('progress_data')->nullable(); // Store progress, bookmarks, etc.
            $table->timestamps();

            // Unique constraint to prevent duplicate access records
            $table->unique(['user_id', 'product_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_product_access');
    }
};
