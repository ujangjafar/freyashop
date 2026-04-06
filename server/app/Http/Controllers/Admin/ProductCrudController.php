<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Barryvdh\DomPDF\Facade\Pdf;
class ProductCrudController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $productQuery = Product::query();
        $productQuery->when($request->search, function ($query, $search) {
            $query->where('title', 'LIKE', '%' . $search . '%');
        });

        $products = $productQuery->paginate(5);


        return Inertia::render('Admin/Products/Index', ['products' => $products]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return Inertia::render('Admin/Products/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
public function store(Request $request)
{
    $request->validate([
        'title' => 'required|max:100',
        'slug' => 'required|max:100',
        'product_images.*' => 'image|mimes:jpg,jpeg,png,webp|max:2048'
    ]);

    $images = [];

    if ($request->hasFile('product_images')) {
        foreach ($request->file('product_images') as $image) {

            $path = $image->store('uploads/products', 'public');

            $images[] = asset('storage/' . $path);
        }
    }

    $product = Product::create([
        'title' => $request->title,
        'slug' => $request->slug,
        'product_images' => $images
    ]);

    session()->flash('success', 'Product created successfully');

    return redirect()->route('dashboard.products.edit', $product->id);
}

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $product = Product::with('categories')->findOrFail($id);
        $product->categoryIds = $product->categories->pluck('id')->toArray();
        $categories = Category::all();
        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $categories
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
        $request->validate([
            'title' => 'max:100',
            'slug' => 'max:100',
            'weight' => 'numeric|min:100',
            'price' => 'numeric|min:2000',
            'description' => 'max:2000',
            'excerpt' => 'max:50',
            'categories' => 'array',
            'categories.*' => 'exists:categories,id',
            'stock' => 'numeric|min:1'
        ]);

        $product = Product::findOrFail($id);

        $product->fill(
            $request->except('categories')
        );
        $product->save();

        $product->categories()->sync($request->categories);

        session()->flash('success', "Product updated successfully");

        return redirect()->route('dashboard.products.edit', $product->id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::findOrFail($id);

        $product->delete();

        session()->flash('success', 'Product deleted successfully');

        return redirect()->route('dashboard.products.index');
    }
}
