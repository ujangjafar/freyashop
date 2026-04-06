<?php

use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\CartController;
use App\Http\Controllers\API\CategoryController;
use App\Http\Controllers\API\CheckoutController;
use App\Http\Controllers\API\MediaController;
use App\Http\Controllers\API\OrderController;
use App\Http\Controllers\API\ProductController;
use App\Http\Controllers\API\RajaongkirController;
use App\Http\Controllers\API\UserAddressController;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\WebhookController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/media', [MediaController::class, 'index']);
Route::post('/media', [MediaController::class, 'store']);
Route::delete('/media/{id}', [MediaController::class, 'destroy']);

Route::post('/rajaongkir/migration', [RajaongkirController::class, 'migration']);
Route::get('/rajaongkir/provinces', [RajaongkirController::class, 'provinces']);
Route::get('/rajaongkir/cities/{province_id}', [RajaongkirController::class, 'cities']);

Route::prefix('auth')->group(function () {
    // /auth/login
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum');
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
});

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);

Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/categories/{slug}', [CategoryController::class, 'show']);

Route::middleware('auth:sanctum,web')->group(function () {
    Route::apiResource('cart', CartController::class);
    Route::apiResource('checkout', CheckoutController::class);

    Route::get('/user-detail', [UserController::class, 'show']);
    Route::put('/user-detail', [UserController::class, 'update']);

    Route::apiResource('user-addresses', UserAddressController::class);

    Route::post('/rajaongkir/cost', [RajaongkirController::class, 'calculateCost']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{order_code}', [OrderController::class, 'show']);
    Route::post('/orders/{order_code}/payment-proof', [OrderController::class, 'uploadPaymentProof']);
});

Route::post('/webhook/midtrans', [WebhookController::class, 'midtrans']);
