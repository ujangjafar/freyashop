# 🚀 Quick Reference: Manual Payment Implementation

## 📌 What Changed?

Your ecommerce app now supports **2 payment methods**:

| Feature        | Online (Midtrans)           | Manual (Bank Transfer)          |
| -------------- | --------------------------- | ------------------------------- |
| Payment URL    | ✅ Generated                | ❌ None                         |
| User Flow      | Redirect to Midtrans portal | Receive instruction to transfer |
| Admin Flow     | Auto webhook confirmation   | Manual verification             |
| Invoice Status | 1 (UNPAID) → 2 (PAID)       | 5 (MANUAL_PENDING) → 2 (PAID)   |
| Expiration     | 3 hours                     | None                            |

---

## 🔧 Files Modified (7 files)

### Models

1. **Order.php** - Added payment_method, stock reduction, helper methods
2. **Invoice.php** - Added payment_method, helper methods
3. **OrderItem.php** - Now has proper FK constraint (via migration)

### Controllers

4. **CheckoutController.php** - Added payment_method logic, stock reduction
5. **CartController.php** - Added user_id validation
6. **OrderCrudController.php** - Added manual payment verification
7. **MidtransService.php** - Added validation method

### Database

8. **2026_03_12_000000_add_payment_method_to_orders_table.php** ✅ NEW

---

## ⚙️ How It Works

### Checkout Flow

```
User selects payment method
    ↓
IF manual:
    ├─ Create Order (status = 1)
    ├─ Create Invoice (status = 5 - MANUAL_PENDING)
    ├─ Reduce stock
    └─ Return order (no payment_url)

IF online:
    ├─ Create Order (status = 1)
    ├─ Create Invoice (status = 1 - UNPAID)
    ├─ Create Midtrans transaction
    ├─ Reduce stock
    └─ Return payment_url
```

### Stock Changes

**Before**: Reduced only when shipped (status = 4)  
**After**: Reduced immediately at checkout ✅

---

## 📊 Invoice Status Codes

```
1 = UNPAID (online payment not yet confirmed)
2 = PAID (payment confirmed - any method)
3 = EXPIRED (online payment window closed)
4 = FAILED/CANCELLED (payment failed)
5 = MANUAL_PENDING (waiting for admin verification)
```

---

## 🧪 Testing Checklist

### Quick Test (5 minutes)

```bash
# 1. Add product to cart
curl -X POST http://localhost:8000/api/cart \
  -H "Authorization: Bearer TOKEN" \
  -d '{"product_id": 1, "quantity": 1}'

# 2. Checkout with manual payment
curl -X POST http://localhost:8000/api/checkout \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "user_address_id": 1,
    "payment_method": "manual",
    "shipping_method": {
      "name": "JNE", "code": "jne",
      "service_name": "Regular", "cost": 50000, "etd": "2-3"
    }
  }'

# 3. Check invoice status = 5 (MANUAL_PENDING)
# 4. Check stock reduced
```

**Full test**: See [E2E_TESTING_GUIDE.md](./E2E_TESTING_GUIDE.md)

---

## 🔒 Security Improvements

✅ Cart user validation - users can only access own cart  
✅ Stock validation - prevents overselling  
✅ Payment method validation - only 'online' or 'manual'  
✅ Admin-only payment verification - prevents fraud

---

## 📱 Frontend Updates Needed

The frontend checkout form needs to be updated to send `payment_method`:

```javascript
// Before
const checkout = await fetch('/api/checkout', {
  method: 'POST',
  body: JSON.stringify({
    user_address_id: 1,
    shipping_method: { ... }
  })
});

// After
const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;

const checkout = await fetch('/api/checkout', {
  method: 'POST',
  body: JSON.stringify({
    user_address_id: 1,
    payment_method: paymentMethod,  // ← ADD THIS
    shipping_method: { ... }
  })
});
```

**UI Elements Needed**:

- Radio buttons: "Online Payment" or "Manual Transfer"
- Show different message based on invoice.payment_method
- Manual: Show bank account transfer instruction
- Online: Redirect to Midtrans

---

## 🚀 Next Steps

### 1. Run Migration

```bash
cd C:\laragon\www\freyashop\server
php artisan migrate
```

### 2. Verify Database

```bash
# Check orders table has payment_method column
php artisan tinker
>>> Schema::hasColumn('orders', 'payment_method')
// Should return: true
```

### 3. Test API

Follow the "Quick Test" section above or use [E2E_TESTING_GUIDE.md](./E2E_TESTING_GUIDE.md)

### 4. Update React Client

- Add payment method selector to checkout form
- Send payment_method in

checkout request

- Handle different responses (payment_url vs no URL)

### 5. Verify Admin Dashboard

- Test manual payment verification workflow
- Ensure admin can update invoice status to PAID
- Check payment_verified_at timestamp recorded

---

## 📋 API Changes Summary

### POST /api/checkout (New Parameter)

**Request**:

```json
{
  "user_address_id": 1,
  "payment_method": "manual",    // NEW: "online" or "manual"
  "shipping_method": { ... },
  "notes": "optional"
}
```

**Response (Manual)**:

```json
{
  "order": {
    "id": 1,
    "order_code": "ORD-20260312-12345",
    "status": "1",
    "payment_method": "manual",
    "grand_total": 20030000,
    "orderItems": [ ... ]
  },
  "invoice": {
    "id": 1,
    "status": "5",              // MANUAL_PENDING
    "payment_method": "manual",
    "payment_url": null,        // No URL
    "amount": 20030000
  }
}
```

**Response (Online)**:

```json
{
  "order": { ... },
  "invoice": {
    "id": 1,
    "status": "1",              // UNPAID
    "payment_method": "online",
    "payment_url": "https://app.sandbox.midtrans.com/snap/...",
    "amount": 20030000,
    "expired_at": 1741833600
  }
}
```

---

## ✨ Key Improvements

| Area                 | Improvement                                      |
| -------------------- | ------------------------------------------------ |
| **Payment Options**  | Users can choose online or manual transfer       |
| **Stock Management** | Reduced at checkout, not at shipment (accurate!) |
| **Security**         | Better user validation, prevents data leaks      |
| **Admin Features**   | Can verify manual payments                       |
| **Code Quality**     | Fixed data type bugs, removed debug code         |
| **Error Handling**   | Better error messages with context               |

---

## 🔍 Verify Implementation

### Check Models

```bash
# In Laravel Tinker
php artisan tinker

# Verify Order model has payment_method
>>> $order = Order::first();
>>> $order->payment_method
=> "manual"

# Verify methods exist
>>> $order->isManualPayment()
=> true

# Test stock reduction
>>> $order->reduceStock()

# Check Invoice
>>> $order->invoice->status
=> "5"
```

### Check Routes

```bash
# All routes still work
GET    /api/cart              ✅
POST   /api/cart              ✅
PUT    /api/cart/{id}         ✅ (now with user validation)
DELETE /api/cart/{id}         ✅ (now with user validation)
POST   /api/checkout          ✅ (now accepts payment_method)
```

---

## 📞 Common Issues & Solutions

**Q: Stock not reducing after checkout**  
A: Check if `Order::reduceStock()` is in the migration result. Run `php artisan migrate:refresh --seed` if needed.

**Q: Invoice status not showing "5" for manual**  
A: Verify migration ran. Check: `php artisan migrate:status`

**Q: Can't verify manual payment in admin**  
A: Ensure admin route accepts `payment_verified` parameter.

**Q: User can see other users' carts**  
A: This is now fixed with user_id validation. Clear cache: `php artisan cache:clear`

---

## ✅ Implementation Verification

Run this to verify everything is working:

```bash
# 1. Check migration
php artisan migrate:status
# Should show: 2026_03_12_000000... MIGRATED

# 2. Check columns
php artisan tinker
Schema::hasColumn('orders', 'payment_method')           # true
Schema::hasColumn('orders', 'payment_verified_at')      # true
Schema::hasColumn('invoices', 'payment_method')         # true

# 3. Test checkout
# Follow Quick Test section

# 4. Check files
# All files listed in "Files Modified" section should exist
```

---

**Status**: ✅ Ready for Testing  
**Last Updated**: 2026-03-12  
**Documentation Files**:

- [E2E_TESTING_GUIDE.md](./E2E_TESTING_GUIDE.md) - Complete testing guide
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Detailed changes
- [Quick Reference](./QUICK_REFERENCE.md) - This file
