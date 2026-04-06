<?php
use App\Http\Controllers\API\OrderController;
use App\Http\Controllers\Admin\CategoryCrudController;
use App\Http\Controllers\Admin\MediaCrudController;
use App\Http\Controllers\Admin\OrderCrudController;
use App\Http\Controllers\Admin\ProductCrudController;
use App\Http\Controllers\Admin\RoleCrudController;
use App\Http\Controllers\Admin\UserAddressCrudController;
use App\Http\Controllers\Admin\UserCrudController;
use App\Models\Order;
use App\Models\User;
use App\Models\Product;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/orders/{order_code}/invoice', [OrderController::class, 'invoice'])
    ->middleware('auth')
    ->name('orders.invoice');

/*
|--------------------------------------------------------------------------
| Guest Route
|--------------------------------------------------------------------------
| Saat website dibuka pertama kali
| langsung diarahkan ke halaman login
*/

Route::get('/', function () {
    return redirect()->route('login');
});


/*
|--------------------------------------------------------------------------
| User / Member Routes
|--------------------------------------------------------------------------
| Halaman ini hanya bisa diakses setelah login
*/

Route::middleware(['auth'])->group(function () {

    Route::get('/home', function () {
        return Inertia::render('User/Home', [
            'products' => Product::with(['media', 'categories'])->latest()->get(),
            'categories' => \App\Models\Category::all(),
        ]);
    })->name('home');

    /*
    |--------------------------------------------------------------------------
    | CART PAGE
    |--------------------------------------------------------------------------
    */
    Route::get('/cart', function () {
        $cart = \App\Models\Cart::where('user_id', auth()->id())
            ->with(['product', 'product.media'])
            ->get();

        return Inertia::render('Cart/Index', [
            'cartItems' => $cart
        ]);
    })->name('cart');

    Route::get('/checkout', function () {
        $cart = \App\Models\Cart::where('user_id', auth()->id())
            ->with(['product', 'product.media'])
            ->get();

        return Inertia::render('Cart/Checkout', [
            'cartItems' => $cart
        ]);
    })->name('checkout');

    /*
    |--------------------------------------------------------------------------
    | ORDERS PAGE
    |--------------------------------------------------------------------------
    */
    Route::get('/orders', function () {
        $orders = \App\Models\Order::where('user_id', auth()->id())
            ->with(['orderItems.product.media', 'invoice'])
            ->latest()
            ->paginate(10);

        return Inertia::render('User/Orders', [
            'orders' => $orders
        ]);
    })->name('orders');

    Route::get('/orders/{order_code}', function ($orderCode) {
        $order = \App\Models\Order::where('order_code', $orderCode)
            ->where('user_id', auth()->id())
            ->with(['orderItems.product.media', 'invoice'])
            ->firstOrFail();

        return Inertia::render('User/OrderDetail', [
            'order' => $order,
            'orderCode' => $orderCode
        ]);
    })->name('orders.show');

    /*
    |--------------------------------------------------------------------------
    | PRODUCT DETAIL PAGE
    |--------------------------------------------------------------------------
    */
    Route::get('/products/{id}', function ($id) {
        $product = Product::with(['media', 'categories'])->findOrFail($id);

        return Inertia::render('User/ProductDetail', [
            'product' => $product,
        ]);
    })->name('product.show');

    /*
    |--------------------------------------------------------------------------
    | CART / TRANSACTION (ADD TO BAG)
    |--------------------------------------------------------------------------
    | Digunakan oleh tombol "Add to Bag"
    */

    Route::post('/cart', function (\Illuminate\Http\Request $request) {
        try {
            $request->validate([
                'product_id' => 'required|exists:products,id',
                'quantity' => 'required|integer|min:1'
            ]);

            $cart = \App\Models\Cart::where('user_id', auth()->user()->id)
                ->where('product_id', $request->product_id)
                ->first();

            if ($cart) {
                return back()->withErrors(['message' => 'Product already in cart']);
            }

            $product = \App\Models\Product::with('media')->find($request->product_id);

            if ($product->stock < $request->quantity) {
                return back()->withErrors(['message' => 'Insufficient stock']);
            }

            $newCart = \App\Models\Cart::create([
                'user_id' => auth()->user()->id,
                'product_id' => $request->product_id,
                'quantity' => $request->quantity
            ]);

            return back()->with('success', 'Product added to cart');
        } catch (\Exception $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    })->name('cart.store');

    Route::post('/cart/{id}/update', function (\Illuminate\Http\Request $request, $id) {
        try {
            $request->validate(['quantity' => 'required|integer|min:1']);

            $cart = \App\Models\Cart::where('id', $id)
                ->where('user_id', auth()->id())
                ->firstOrFail();

            $product = $cart->product;
            if ($product->stock < $request->quantity) {
                return back()->withErrors(['message' => 'Insufficient stock']);
            }

            $cart->update(['quantity' => $request->quantity]);
            return back()->with('success', 'Cart updated');
        } catch (\Exception $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    })->name('cart.update');

    Route::post('/cart/{id}/delete', function ($id) {
        try {
            $cart = \App\Models\Cart::where('id', $id)
                ->where('user_id', auth()->id())
                ->firstOrFail();

            $cart->delete();
            return back()->with('success', 'Item removed');
        } catch (\Exception $e) {
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    })->name('cart.delete');

});


/*
|--------------------------------------------------------------------------
| Admin Routes (Admin Only)
|--------------------------------------------------------------------------
*/

Route::prefix('dashboard')
    ->as('dashboard.')
    ->middleware(['auth', 'admin'])
    ->group(function () {

    Route::get('/', function () {

        $revenue = 0;

        try {
            $revenue = Order::sum('total_price');
        } catch (\Exception $e) {
            $revenue = 0;
        }

        return Inertia::render('Dashboard', [
            'total_revenue' => number_format($revenue, 0, ',', '.'),
            'total_orders'  => Order::count(),
            'new_customers' => User::whereMonth('created_at', now()->month)->count(),
        ]);

    })->name('index');


    // USER MANAGEMENT
    Route::put('/users/{id}/detail', [UserCrudController::class, 'updateDetail'])
        ->name('users.detail.update');

    Route::resource('users', UserCrudController::class)->names('users');
    Route::resource('roles', RoleCrudController::class)->names('roles');
    Route::resource('media', MediaCrudController::class)->names('media');
    Route::resource('categories', CategoryCrudController::class)->names('categories');
    Route::resource('user-addresses', UserAddressCrudController::class)->names('user-addresses');
    Route::resource('products', ProductCrudController::class)->names('products');


    // ORDER ROUTES
    Route::post(
        'orders/expiration/{invoiceId}',
        [OrderCrudController::class, 'checkExpiredPayment']
    )->name('orders.expiration');

    Route::get('orders/report', [OrderCrudController::class, 'report'])->name('orders.report');

    Route::resource('orders', OrderCrudController::class)->names('orders');

});


/*
|--------------------------------------------------------------------------
| Auth Routes
|--------------------------------------------------------------------------
*/

require __DIR__.'/auth.php';
