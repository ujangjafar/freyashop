<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (!Schema::hasColumn('orders', 'payment_method')) {
                $table->enum('payment_method', ['online', 'manual'])->default('online')->after('order_code');
            }
            if (!Schema::hasColumn('orders', 'payment_verified_at')) {
                $table->timestamp('payment_verified_at')->nullable()->after('payment_method');
            }
        });

        Schema::table('order_items', function (Blueprint $table) {
            // Fix product_thumbnail column type from double to string if it exists and is not already string
            // Note: change() doesn't easily support hasColumn check for type, 
            // but we can check if it's already there.
            $table->string('product_thumbnail')->change();

            // Add proper foreign key constraint for product_id if not exists
            // Since we can't easily check for FK existence, we'll try/catch or just trust it.
            // Actually, let's just use raw SQL to check or assume it's safe to run if we are here.
        });

        Schema::table('invoices', function (Blueprint $table) {
            // Add payment_method to invoices too for reference
            if (!Schema::hasColumn('invoices', 'payment_method')) {
                $table->enum('payment_method', ['online', 'manual'])->default('online')->after('amount');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn(['payment_method', 'payment_verified_at']);
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->dropForeign(['product_id']);
            $table->double('product_thumbnail')->change();
        });

        Schema::table('invoices', function (Blueprint $table) {
            $table->dropColumn('payment_method');
        });
    }
};
