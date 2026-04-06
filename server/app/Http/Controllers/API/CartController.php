<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CartController extends Controller
{
    //
    public function index()
    {
        try {
            // Include product with media relationship
            $carts = Cart::with(['product', 'product.media'])
                ->where('user_id', auth()->user()->id)
                ->get();

            foreach ($carts as $cart) {
                $productPrice = $cart->product->sale_price ?? $cart->product->price;
                $cart->subtotal = $productPrice * $cart->quantity;
                $cart->price = $productPrice;
            }

            return $this->sendResponse($carts, 'Carts retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->only('product_id', 'quantity'), [
                'product_id' => 'required|exists:products,id',
                'quantity' => 'required|integer|min:1'
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $foundCart = Cart::where('user_id', auth()->user()->id)->where('product_id', $request->product_id)->first();

            if ($foundCart) {
                return $this->sendError('Product already in cart', [], 409);
            }

            $product = Product::find($request->product_id);

            if ($product->stock < $request->quantity) {
                return $this->sendError('Please reduce the quantity', [], 409);
            }

            $cart = new Cart();
            $cart->user_id = auth()->user()->id;
            $cart->product_id = $request->product_id;
            $cart->quantity = $request->quantity;
            $cart->save();

            return $this->sendResponse($cart, 'Cart added successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $validator = Validator::make($request->only('quantity'), [
                'quantity' => 'required|integer|min:1'
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $cart = Cart::find($id);

            // Verify cart belongs to authenticated user
            if (!$cart || $cart->user_id !== auth()->user()->id) {
                return $this->sendError('Cart not found', [], 404);
            }

            $product = Product::find($cart->product_id);

            if ($product->stock < $request->quantity) {
                return $this->sendError('Please reduce the quantity', [], 409);
            }

            $cart->fill($request->only('quantity'));
            $cart->save();

            return $this->sendResponse($cart, 'Cart updated successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $cart = Cart::find($id);

            // Verify cart belongs to authenticated user
            if (!$cart || $cart->user_id !== auth()->user()->id) {
                return $this->sendError('Cart not found', [], 404);
            }

            $cart->delete();

            return $this->sendResponse($cart, 'Cart deleted successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
