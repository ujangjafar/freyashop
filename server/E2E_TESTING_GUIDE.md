# 🧪 End-to-End Testing Guide: Cart & Checkout (Manual Payment)

## 📋 Test Setup

**Base URL**: `http://localhost:8000/api` (or your Laravel API URL)
**Headers**:

```json
{
    "Accept": "application/json",
    "Content-Type": "application/json"
}
```

---

## ✅ TEST SUITE 1: Cart Management

### 1.1 Register New User

**POST** `/auth/register`

```json
{
    "name": "Test User",
    "email": "testuser@example.com",
    "password": "password123",
    "password_confirmation": "password123"
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "token": "YOUR_SANCTUM_TOKEN",
        "user": { ... }
    }
}
```

**Save token for next requests** ✅

---

### 1.2 Login (Alternative)

**POST** `/auth/login`

```json
{
    "email": "testuser@example.com",
    "password": "password123"
}
```

---

### 1.3 Get Available Products

**GET** `/products`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "Laptop",
            "slug": "laptop",
            "price": 10000000,
            "sale_price": 9000000,
            "stock": 10,
            "weight": 2,
            "product_images": [
                { "id": 1, "image_path": "/path/to/image.jpg" }
            ]
        },
        ...
    ]
}
```

**Note down product IDs with stock > 0** ✅

---

### 1.4 Add Product to Cart

**POST** `/api/cart`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "product_id": 1,
    "quantity": 2
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Cart added successfully",
    "data": {
        "id": 1,
        "user_id": 1,
        "product_id": 1,
        "quantity": 2,
        "created_at": "2026-03-12T...",
        "updated_at": "2026-03-12T..."
    }
}
```

**Verify**:

- ✅ Cart item created with correct product_id and quantity
- ✅ user_id matches authenticated user

---

### 1.5 Attempt to Add Same Product Again (Should Fail)

**POST** `/api/cart`

```json
{
    "product_id": 1,
    "quantity": 1
}
```

**Expected Response: 409 Conflict**

```json
{
    "success": false,
    "message": "Product already in cart"
}
```

✅ This validates that duplicate products can't be added

---

### 1.6 Get Cart Items

**GET** `/api/cart`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Carts retrieved successfully",
    "data": [
        {
            "id": 1,
            "user_id": 1,
            "product_id": 1,
            "quantity": 2,
            "product": {
                "id": 1,
                "title": "Laptop",
                "price": 10000000,
                "sale_price": 9000000,
                "stock": 10,
                "weight": 2,
                "product_images": [...]
            },
            "subtotal": 18000000,
            "price": 9000000,
            "created_at": "2026-03-12T...",
            "updated_at": "2026-03-12T..."
        }
    ]
}
```

**Verify**:

- ✅ Only current user's cart items returned
- ✅ Subtotal calculated correctly (quantity × sale_price or price)
- ✅ product_images included

---

### 1.7 Add Another Product to Cart

**POST** `/api/cart`

```json
{
    "product_id": 2,
    "quantity": 1
}
```

**Expected Response: 200 OK** ✅

---

### 1.8 Update Cart Item Quantity

**PUT** `/api/cart/{cart_id}`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "quantity": 3
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Cart updated successfully",
    "data": {
        "id": 1,
        "quantity": 3,
        ...
    }
}
```

**Verify**:

- ✅ Quantity updated to 3
- ✅ Cart belongs to authenticated user (user_id validation)

---

### 1.9 Attempt Update of Another User's Cart (Should Fail)

**How to test**: Use a different user's authorization token and try to update cart_id of the first user

**Expected Response: 404 Not Found**

```json
{
    "success": false,
    "message": "Cart not found"
}
```

**Verify**:

- ✅ User cannot modify another user's cart due to user_id validation

---

### 1.10 Delete Cart Item

**DELETE** `/api/cart/{cart_id}`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Cart deleted successfully",
    "data": { ... }
}
```

---

### 1.11 Get Cart Again (Verify Deletion)

**GET** `/api/cart`

**Expected Response: 200 OK** - Cart should have 1 item (second product added) ✅

---

## ✅ TEST SUITE 2: User Setup (Required for Checkout)

### 2.1 Complete User Billing Information

**PUT** `/api/user-detail`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "billing_name": "Test User",
    "billing_email": "test@example.com",
    "billing_phone": "081234567890"
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "User detail updated successfully",
    "data": {
        "id": 1,
        "user_id": 1,
        "billing_name": "Test User",
        "billing_email": "test@example.com",
        "billing_phone": "081234567890",
        "billing_address": null,
        ...
    }
}
```

✅ **Required before checkout**

---

### 2.2 Get Provinces (for Shipping Address)

**GET** `/api/rajaongkir/provinces`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "data": [
        {
            "province_id": "1",
            "province": "Banten"
        },
        {
            "province_id": "2",
            "province": "Bengkulu"
        },
        ...
    ]
}
```

**Note province_id** ✅

---

### 2.3 Get Cities by Province

**GET** `/api/rajaongkir/cities/1` (Banten)

**Expected Response: 200 OK**

```json
{
    "success": true,
    "data": [
        {
            "city_id": "1",
            "province_id": "1",
            "city_name": "Kota Medan"
        },
        ...
    ]
}
```

**Note city_id** ✅

---

### 2.4 Create Shipping Address

**POST** `/api/user-addresses`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "address": "Jl. Merdeka No. 123, Apartment 4B",
    "province": "Banten",
    "city": "Kota Tangerang",
    "shipping_city_id": 1
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "User address created successfully",
    "data": {
        "id": 1,
        "user_id": 1,
        "address": "Jl. Merdeka No. 123, Apartment 4B",
        "province": "Banten",
        "city": "Kota Tangerang",
        "shipping_city_id": 1,
        "created_at": "2026-03-12T...",
        "updated_at": "2026-03-12T..."
    }
}
```

**Note user_address_id** ✅

---

## ✅ TEST SUITE 3: Checkout - Manual Payment

### 3.1 Calculate Shipping Cost

**POST** `/api/rajaongkir/cost`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "destination_city_id": 1,
    "weight": 3
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "data": [
        {
            "code": "jne",
            "name": "JNE",
            "service_name": "Regular",
            "description": "Layanan JNE Regular",
            "services": [
                {
                    "service": "OKE",
                    "name": "Regular",
                    "service_desc": "Ongkir Kilat Ekonomis",
                    "cost": [
                        {
                            "value": 50000,
                            "etd": "2 - 3",
                            "note": ""
                        }
                    ]
                },
                ...
            ]
        },
        ...
    ]
}
```

**Choose one shipping method**, note:

- `service_name` (e.g., "JNE")
- `name` (e.g., "Regular")
- `cost` value from the services array ✅

---

### 3.2 Checkout - Manual Payment Method

**POST** `/api/checkout`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "user_address_id": 1,
    "payment_method": "manual",
    "shipping_method": {
        "name": "JNE",
        "code": "jne",
        "service_name": "Regular",
        "cost": 50000,
        "etd": "2 - 3"
    },
    "notes": "Please deliver during working hours"
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Order has been created successfully",
    "data": {
        "id": 1,
        "user_id": 1,
        "status": "1",
        "payment_method": "manual",
        "payment_verified_at": null,
        "order_code": "ORD-20260312-12345",
        "order_date": "2026-03-12",
        "subtotal": 18000000,
        "tax": 1980000,
        "shipping_cost": 50000,
        "grand_total": 20030000,
        "shipping_detail": {
            "name": "JNE",
            "code": "jne",
            "service_name": "Regular",
            "cost": 50000,
            "etd": "2 - 3"
        },
        "shipping_address_detail": {
            "id": 1,
            "address": "Jl. Merdeka No. 123, Apartment 4B",
            "province": "Banten",
            "city": "Kota Tangerang",
            ...
        },
        "orderItems": [
            {
                "id": 1,
                "order_id": 1,
                "product_id": 1,
                "product_title": "Laptop",
                "product_price": 9000000,
                "product_thumbnail": "/path/to/image.jpg",
                "qty": 3,
                "subtotal": 27000000,
                "created_at": "2026-03-12T...",
                "updated_at": "2026-03-12T..."
            }
        ],
        "invoice": {
            "id": 1,
            "order_id": 1,
            "status": "5",
            "payment_method": "manual",
            "payment_url": null,
            "amount": 20030000,
            "paid_at": null,
            "expired_at": null,
            "raw_response": null,
            "created_at": "2026-03-12T...",
            "updated_at": "2026-03-12T..."
        },
        "created_at": "2026-03-12T...",
        "updated_at": "2026-03-12T..."
    }
}
```

**Verify**:

- ✅ Order created with `payment_method: "manual"`
- ✅ Order `status: "1"` (Pending Payment)
- ✅ Invoice created with `status: "5"` (MANUAL_PENDING)
- ✅ Invoice `payment_url: null` (no Midtrans for manual)
- ✅ Invoice `payment_method: "manual"`
- ✅ OrderItems created with all products from cart
- ✅ Subtotal, tax, shipping_cost, grand_total calculated correctly
- ✅ Order code generated (ORD-{date}-{random})

---

### 3.3 Verify Stock Reduced After Checkout

**GET** `/api/products/1` (check the laptop product)

**Expected**: Stock should be reduced by quantity ordered (3 in this case)

**Before**: stock: 10
**After**: stock: 7 ✅

---

### 3.4 Verify Cart Items Cleared After Checkout

**GET** `/api/cart`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Carts retrieved successfully",
    "data": []
}
```

✅ Cart should be empty

---

### 3.5 Get User's Orders

**GET** `/api/orders`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Orders retrieved successfully",
    "data": {
        "data": [
            {
                "id": 1,
                "user_id": 1,
                "order_code": "ORD-20260312-12345",
                "status": "1",
                "payment_method": "manual",
                "grand_total": 20030000,
                "order_date": "2026-03-12",
                ...
            }
        ],
        "links": { ... },
        "meta": { ... }
    }
}
```

✅ Order appears in user's order list

---

### 3.6 Get Order Detail

**GET** `/api/orders/{order_code}`

e.g., `/api/orders/ORD-20260312-12345`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Order retrieved successfully",
    "data": {
        "id": 1,
        "order_code": "ORD-20260312-12345",
        "status": "1",
        "payment_method": "manual",
        "user": {
            "id": 1,
            "name": "Test User",
            "email": "testuser@example.com",
            "detail": {
                "billing_name": "Test User",
                "billing_email": "test@example.com",
                "billing_phone": "081234567890"
            }
        },
        "orderItems": [ ... ],
        "invoice": {
            "status": "5",
            "payment_method": "manual",
            "amount": 20030000
        },
        ...
    }
}
```

✅ Full order details retrieved including items and invoice

---

## ✅ TEST SUITE 4: Checkout - Online Payment (Midtrans)

### 4.1 Add Products to New Cart (Reset)

Repeat steps 1.3-1.10 to add product to cart

---

### 4.2 Checkout - Online Payment Method

**POST** `/api/checkout`

**Header**: `Authorization: Bearer YOUR_SANCTUM_TOKEN`

```json
{
    "user_address_id": 1,
    "payment_method": "online",
    "shipping_method": {
        "name": "JNE",
        "code": "jne",
        "service_name": "Regular",
        "cost": 50000,
        "etd": "2 - 3"
    },
    "notes": "Please deliver in morning"
}
```

**Expected Response: 200 OK**

```json
{
    "success": true,
    "message": "Order has been created successfully",
    "data": {
        "id": 2,
        "order_code": "ORD-20260312-54321",
        "status": "1",
        "payment_method": "online",
        "orderItems": [ ... ],
        "invoice": {
            "id": 2,
            "status": "1",
            "payment_method": "online",
            "payment_url": "https://app.sandbox.midtrans.com/snap/v2/redirection/...",
            "amount": 20030000,
            "expired_at": 1741833600,
            "created_at": "2026-03-12T...",
            ...
        },
        ...
    }
}
```

**Verify**:

- ✅ Invoice `status: "1"` (UNPAID)
- ✅ Invoice `payment_url` contains valid Midtrans redirect URL
- ✅ Invoice `expired_at` is 3 hours from now (payment expires)
- ✅ Stock reduced same as manual payment ✅

---

### 4.3 Simulate Midtrans Payment Callback

**Scenario**: User completes payment on Midtrans portal

When Midtrans confirms payment, it will call:
**POST** `/api/webhook/midtrans`

(This is handled by WebhookController automatically)

---

## ✅ TEST SUITE 5: Error Scenarios

### 5.1 Checkout Without Billing Information

**Try checkout without completing step 2.1**

**Expected Response: 400 Bad Request**

```json
{
    "success": false,
    "message": "Please complete your billing information first"
}
```

✅ User blocked until billing info complete

---

### 5.2 Checkout Without Shipping Address

**POST** `/api/checkout` with invalid `user_address_id`

**Expected Response: 422 Unprocessable Entity**

```json
{
    "success": false,
    "message": "Validation Error.",
    "data": {
        "user_address_id": ["The selected user address id is invalid."]
    }
}
```

✅ Validation prevents invalid address

---

### 5.3 Checkout With Empty Cart

**Delete all cart items then try checkout**

**Expected Response: 400 Bad Request**

```json
{
    "success": false,
    "message": "Cart is empty"
}
```

✅ Cannot checkout with empty cart

---

### 5.4 Checkout With Insufficient Stock

**Add product with qty > available stock**

**POST** `/api/cart`

```json
{
    "product_id": 1,
    "quantity": 100
}
```

**Expected Response: 409 Conflict**

```json
{
    "success": false,
    "message": "Please reduce the quantity"
}
```

✅ Stock validation works at cart level

---

### 5.5 Invalid Payment Method

**POST** `/api/checkout` with invalid payment_method

```json
{
    "payment_method": "bitcoin",
    ...
}
```

**Expected Response: 422 Unprocessable Entity**

```json
{
    "success": false,
    "message": "Validation Error.",
    "data": {
        "payment_method": ["The selected payment method is invalid."]
    }
}
```

✅ Only 'online' and 'manual' allowed

---

## ✅ TEST SUITE 6: Admin Dashboard - Manual Payment Verification

### 6.1 Login as Admin

**POST** `/auth/login` (use admin account)

---

### 6.2 View Orders in Admin Dashboard

**GET** `/dashboard/orders` (Inertia route)

**Expected**: See list of orders including the manual payment one

- Order code visible
- Status visible
- Payment method visible (if shown in UI)

✅

---

### 6.3 View Manual Payment Order Detail

**GET** `/dashboard/orders/{order_id}/edit` (Inertia route)

**Expected**: Order detail page with:

- Order items
- Invoice status: "MANUAL_PENDING"
- Button to verify payment ✅

---

### 6.4 Verify Manual Payment (Admin Action)

**PUT** `/dashboard/orders/{order_id}`

```json
{
    "status": "2",
    "payment_verified": true,
    "resi_code": null
}
```

**Expected**: Invoice status changed to "PAID" (status 2) ✅

---

## 📋 Summary Checklist

### Cart Functionality

- [x] Add product to cart
- [x] View cart items (filtered by user)
- [x] Update cart quantity
- [x] Delete cart item
- [x] User ID validation on all cart operations
- [x] Stock validation when adding to cart
- [x] Cannot add duplicate products

### User Setup

- [x] Complete billing information
- [x] Add shipping address
- [x] Get provinces and cities

### Checkout - Manual Payment

- [x] Create order with payment_method: "manual"
- [x] Invoice status = MANUAL_PENDING
- [x] No payment URL returned
- [x] Stock reduced immediately after checkout
- [x] Cart items cleared after checkout
- [x] Order retrievable via user orders endpoint

### Checkout - Online Payment

- [x] Create order with payment_method: "online"
- [x] Invoice status = UNPAID
- [x] Midtrans payment URL returned
- [x] Invoice expires in 3 hours
- [x] Stock reduced same way as manual

### Error Handling

- [x] Missing billing information blocks checkout
- [x] Invalid shipping address rejected
- [x] Empty cart rejected
- [x] Insufficient stock prevented
- [x] Invalid payment method rejected

### Admin Features

- [x] Verify manual payment
- [x] Update invoice status to PAID
- [x] Update order status

---

## 🚀 Deployment Checklist

Before going live:

- [ ] Run migrations: `php artisan migrate`
- [ ] Test both payment methods in staging
- [ ] Verify stock reduction actually happens
- [ ] Test manual payment verification flow
- [ ] Confirm invoice status tracking
- [ ] Test with real Midtrans credentials
- [ ] User acceptance testing complete

---

**Last Updated**: 2026-03-12
**Status**: ✅ Ready for Testing
