<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Order;
use App\Models\User;
use App\Models\UserShippingAddress;
use App\Services\MidtransService;
use App\Services\RajaongkirService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;

class CheckoutController extends Controller
{
    public $rajaongkirService;
    public $midtransService;

    public function __construct(RajaongkirService $rajaongkirService, MidtransService $midtransService)
    {
        $this->rajaongkirService = $rajaongkirService;
        $this->midtransService = $midtransService;
    }
    //
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'user_address_id' => 'required|exists:user_shipping_addresses,id',
                'payment_method' => 'required|in:online,manual',
                'shipping_method' => 'required|array',
                'shipping_method.name' => 'required|string',
                'shipping_method.code' => 'required|string',
                'shipping_method.service_name' => 'required|string',
                'shipping_method.cost' => 'required|numeric',
                'shipping_method.etd' => 'required|string'
            ]);

            $user = User::with('detail')->find(auth()->user()->id);

            if (!$user->detail || !$user->detail->billing_name || !$user->detail->billing_email || ! $user->detail->billing_phone) {
                return $this->sendError('Please complete your billing information first', [], 400);
            }

            if ($validator->fails()) {
                return $this->sendError('Validation Error.', $validator->errors(), 422);
            }

            $cart = Cart::with(['product', 'product.media'])->where('user_id', auth()->id())->get();

            if (count($cart) == 0) {
                return $this->sendError('Cart is empty', [], 400);
            }

            // Validate stock availability for all cart items
            foreach ($cart as $c) {
                if ($c->product->stock < $c->quantity) {
                    return $this->sendError('Product "' . $c->product->title . '" has insufficient stock', [], 409);
                }
            }

            $weight = 0;
            $subtotal = 0;
            foreach ($cart as $c) {
                $weight += $c->product->weight * $c->quantity;
                $productPrice = $c->product->sale_price ?? $c->product->price;
                $subtotal += $productPrice * $c->quantity;
            }
            $tax = $subtotal * 0.11;

            $userAddress = UserShippingAddress::find($request->user_address_id);
            $selectedShippingMethod = $request->shipping_method;

            // Only recalculate Rajaongkir cost to prevent tampering IF it's an API-provided address
            if ($userAddress->shipping_city_id) {
                try {
                    $shippingMethodData = $this->rajaongkirService->calculateCost($userAddress->shipping_city_id, $weight);
                    foreach ($shippingMethodData as $shippingMethod) {
                        if ($shippingMethod['service_name'] != $selectedShippingMethod['name']) {
                            continue;
                        }
                        foreach ($shippingMethod['services'] as $service) {
                            if ($service['name'] == $selectedShippingMethod['service_name']) {
                                $selectedShippingMethod['cost'] = $service['cost'][0]['value'] ?? $service['cost'];
                            }
                        }
                    }
                } catch (\Exception $e) {
                    // Ignore rajaongkir error, fallback to frontend cost
                }
            }

            $hasFound = true;
            $orderCode = 'ORD-' . date('Ymd') . '-' . rand(10000, 99999);
            while ($hasFound) {
                $foundOrder = Order::where('order_code', $orderCode)->first();
                if (!$foundOrder) {
                    $hasFound = false;
                }
                $orderCode = 'ORD-' . date('Ymd') . '-' . rand(10000, 99999);
            }
            $shipping_cost = $selectedShippingMethod['cost'];
            $grand_total = $subtotal + $shipping_cost + $tax;

            // Create order with payment_method
            $order = Order::create([
                'user_id' => auth()->user()->id,
                'status' => '1',
                'payment_method' => $request->payment_method,
                'shipping_detail' => $selectedShippingMethod,
                'shipping_address_detail' => $userAddress,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'shipping_cost' => $shipping_cost,
                'grand_total' => $grand_total,
                'notes' => $request->notes,
                'order_date' => date('Y-m-d'),
                'order_code' => $orderCode
            ]);

            $order->orderItems()->createMany($cart->map(function ($c) {
                $productPrice = $c->product->sale_price ?? $c->product->price;
                return [
                    'product_title' => $c->product->title,
                    'product_price' => $c->product->sale_price ?? $c->product->price,
                    'product_thumbnail' => $c->product->product_images[0] ?? '',
                    'qty' => $c->quantity,
                    'subtotal' => $productPrice * $c->quantity,
                    'product_id' => $c->product->id
                ];
            })->toArray());

            // Reduce stock immediately after creating order items
            $order->reduceStock();

                // create standard manual invoice for all orders
                $order->invoice()->create([
                    'expired_at' => null, // No expiration for manual payment
                    'status' => '5', // MANUAL_PENDING
                    'payment_url' => null,
                    'amount' => $order->grand_total
                ]);

            $order = Order::with(['orderItems', 'invoice'])->find($order->id);

            // Delete cart items only after successful order creation
            Cart::where('user_id', $user->id)->delete();

            return $this->sendResponse($order, 'Order has been created successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error: ' . $th->getMessage(), [], 500);
        }
    }
}
