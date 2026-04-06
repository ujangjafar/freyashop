<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'paid_at' => 'datetime',
        'expired_at' => 'datetime',
        'raw_response' => 'array'
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    /**
     * Check if invoice is paid
     */
    public function isPaid()
    {
        return $this->status === '2';
    }

    /**
     * Check if invoice is expired
     */
    public function isExpired()
    {
        return $this->status === '3';
    }

    /**
     * Check if invoice is pending manual payment
     */
    public function isManualPending()
    {
        return $this->status === '5';
    }
}
