<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        try {
            $productQuery = Product::query();

            $productQuery->when($request->search, function ($query, $search) {
                return $query->where('title', 'like', '%' . $search . '%');
            });

            $products = $productQuery->with(['categories','media'])->paginate($request->per_page ?? 10);

            return $this->sendResponse($products, 'Retrieved products successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function show($slug)
    {
        try {
            $product = Product::where('slug', $slug)->with(['categories','media'])->first();

            if (!$product) {
                return $this->sendError('Product not found', [], 404);
            }

            // Normalisasi product_images: gabungkan dari field JSON dan relasi media
            $images = [];

            // Dari field product_images (JSON array URL)
            if (!empty($product->product_images)) {
                foreach ($product->product_images as $img) {
                    $images[] = $img;
                }
            }

            // Dari relasi media (tabel product_images, field file_path)
            if ($product->media && $product->media->count() > 0) {
                foreach ($product->media as $m) {
                    $url = asset('storage/' . $m->file_path);
                    if (!in_array($url, $images)) {
                        $images[] = $url;
                    }
                }
            }

            $product->product_images = $images;

            return $this->sendResponse($product, 'Retrieved product successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
