<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'shipping_detail' => 'array',
        'shipping_address_detail' => 'array',
        'payment_method' => 'string',
        'payment_verified_at' => 'datetime'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function invoice()
    {
        return $this->hasOne(Invoice::class);
    }

    /**
     * Reduce product stock based on order items
     * Called during checkout to ensure stock accuracy
     */
    public function reduceStock()
    {
        foreach ($this->orderItems as $orderItem) {
            $product = Product::find($orderItem->product_id);
            if ($product) {
                $product->stock -= $orderItem->qty;
                $product->save();
            }
        }
    }

    /**
     * Restore product stock (for cancelled orders)
     */
    public function restoreStock()
    {
        foreach ($this->orderItems as $orderItem) {
            $product = Product::find($orderItem->product_id);
            if ($product) {
                $product->stock += $orderItem->qty;
                $product->save();
            }
        }
    }

    /**
     * Check if order payment is manual
     */
    public function isManualPayment()
    {
        return $this->payment_method === 'manual';
    }

    /**
     * Check if order payment is online
     */
    public function isOnlinePayment()
    {
        return $this->payment_method === 'online';
    }
}
