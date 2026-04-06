<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $guarded = [];

    public function categories()
    {
        return $this->belongsToMany(Category::class, 'product_has_categories');
    }

    public function media()
    {
        return $this->hasMany(ProductImage::class); // relasi ke tabel product_images
    }

    protected $casts = [
        'product_images' => 'array'
    ];
}
