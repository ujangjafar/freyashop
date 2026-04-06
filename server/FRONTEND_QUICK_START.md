# 🚀 Frontend Setup & Quick Start

**Framework**: React + Inertia.js  
**Styling**: Tailwind CSS + DaisyUI  
**Icons**: lucide-react  
**Build Tool**: Vite

---

## 📦 Installation

### 1. Install Dependencies

```bash
cd server
npm install
```

or with yarn:

```bash
yarn install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` or whatever Vite assigns.

---

## 🎯 New Pages & Routes

### User Routes (Protected - Requires Login)

| Route            | Page          | File                         | Purpose                    |
| ---------------- | ------------- | ---------------------------- | -------------------------- |
| `/cart`          | Shopping Cart | `Pages/Cart/Index.jsx`       | View & manage cart items   |
| `/checkout`      | Checkout      | `Pages/Cart/Checkout.jsx`    | Multi-step checkout wizard |
| `/orders`        | My Orders     | `Pages/User/Orders.jsx`      | View all orders            |
| `/orders/{code}` | Order Detail  | `Pages/User/OrderDetail.jsx` | View single order details  |

### Access in Code

Use `route()` helper from Inertia:

```jsx
// Navigate
import { Link } from '@inertiajs/react';

<Link href={route('cart')}>View Cart</Link>
<Link href={route('checkout')}>Checkout</Link>
<Link href={route('orders')}>My Orders</Link>
<Link href={route('orders.show', { order_code: 'ORD-123' })}>View Order</Link>
```

---

## 🧩 Component Usage

### 1. CartItem Component

Display individual cart items with quantity controls:

```jsx
import CartItemComponent from "Components/atoms/CartItem";

<CartItemComponent
    item={cartItem}
    onUpdate={(id, qty) => handleUpdate(id, qty)}
    onDelete={(id) => handleDelete(id)}
    loading={isUpdating}
/>;
```

### 2. PaymentMethodSelector

Payment method picker (Online/Manual):

```jsx
import PaymentMethodSelector from "Components/atoms/PaymentMethodSelector";

<PaymentMethodSelector
    value={paymentMethod} // "online" or "manual"
    onChange={(method) => setPaymentMethod(method)}
/>;
```

### 3. ShippingMethodSelector

Shipping options picker:

```jsx
import ShippingMethodSelector from "Components/atoms/ShippingMethodSelector";

<ShippingMethodSelector
    shippingMethods={methods} // Array from API
    loading={isCalculating}
    error={error}
    value={selected} // Currently selected method
    onChange={(method) => setSelected(method)}
/>;
```

---

## 🔌 API Integration

### Using API Service

All API calls are centralized in `utils/api.js`:

```jsx
import {
    cartAPI,
    checkoutAPI,
    ordersAPI,
    shippingAPI,
    userAddressAPI,
    userDetailAPI
} from 'utils/api';

// Cart operations
const cart = await cartAPI.getCart();
await cartAPI.addToCart(productId, quantity);
await cartAPI.updateCartItem(cartId, newQuantity);
await cartAPI.deleteCartItem(cartId);

// Checkout
const order = await checkoutAPI.checkout({
    user_address_id: 1,
    payment_method: 'manual',
    shipping_method: { ... }
});

// Orders
const orders = await ordersAPI.getOrders({ page: 1 });
const orderDetail = await ordersAPI.getOrderDetail(orderCode);

// Shipping
const provinces = await shippingAPI.getProvinces();
const cities = await shippingAPI.getCities(provinceId);
const costs = await shippingAPI.calculateCost(cityId, weight);

// Addresses
const addresses = await userAddressAPI.getAddresses();
await userAddressAPI.createAddress(data);
await userAddressAPI.updateAddress(id, data);
await userAddressAPI.deleteAddress(id);

// User Detail
const detail = await userDetailAPI.getUserDetail();
await userDetailAPI.updateUserDetail(data);
```

### Error Handling

```jsx
try {
    const response = await cartAPI.getCart();
    setCart(response.data.data);
} catch (error) {
    const message = error.response?.data?.message || "An error occurred";
    toast.error(message);
}
```

---

## 🎨 Using Lucide Icons

### Import Icons

```jsx
import {
    ShoppingCart,
    Trash2,
    Plus,
    Minus,
    CreditCard,
    Banknote,
    Truck,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
```

### Using in JSX

```jsx
<ShoppingCart size={24} className="text-yellow-600" />
<Trash2 size={18} className="text-red-600" />

// With animation
<Loader size={24} className="animate-spin text-yellow-600" />
```

### Common Sizes

- Small: `size={16}`
- Medium: `size={20}` (default)
- Large: `size={24}`
- Extra Large: `size={32}`

### Color Classes (Tailwind)

- `text-yellow-600` - Primary
- `text-neutral-600` - Secondary
- `text-red-600` - Error/Danger
- `text-green-600` - Success
- `text-blue-600` - Info

---

## 🔄 State Management

### Using React Hooks

```jsx
import { useState, useEffect } from 'react';

function MyComponent() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch data
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await someAPI.getData();
            setData(response.data.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        // JSX
    );
}
```

---

## 📨 Notifications (Sonner Toast)

```jsx
import { toast } from "sonner";

// Success
toast.success("Operation successful!");

// Error
toast.error("Something went wrong");

// Info
toast.info("This is an info message");

// With description
toast.success("Success", {
    description: "Your order has been placed",
});
```

---

## 🗂️ File Structure Reference

```
server/resources/js/
├── Pages/
│   ├── Cart/
│   │   ├── Index.jsx          ← Cart page
│   │   └── Checkout.jsx       ← Checkout page
│   ├── User/
│   │   ├── Orders.jsx         ← Orders list
│   │   └── OrderDetail.jsx    ← Order detail
│   └── ...existing...
├── Components/
│   └── atoms/
│       ├── CartItem.jsx       ← Cart item component
│       ├── PaymentMethodSelector.jsx
│       ├── ShippingMethodSelector.jsx
│       ├── FormInput.jsx      ← Existing
│       ├── FormSelect.jsx     ← Existing
│       └── ...existing...
├── Layouts/
│   ├── BaseLayout.jsx         ← Main layout (use this!)
│   └── ...existing...
├── utils/
│   ├── api.js                 ← API service
│   └── ...existing...
└── app.jsx                    ← Entry point
```

---

## 🎓 Common Patterns

### Pattern 1: Fetching Data

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await api.getData();
            setData(response.data.data);
        } catch (error) {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    fetchData();
}, []);
```

### Pattern 2: Form Submission

```jsx
const [formData, setFormData] = useState({});
const [submitting, setSubmitting] = useState(false);

const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        setSubmitting(true);
        await api.submitForm(formData);
        toast.success("Submitted successfully");
    } catch (error) {
        toast.error(error.response?.data?.message);
    } finally {
        setSubmitting(false);
    }
};
```

### Pattern 3: Conditional Rendering

```jsx
{
    loading ? (
        <div>Loading...</div>
    ) : data.length === 0 ? (
        <div>No data found</div>
    ) : (
        <div>{/* Render data */}</div>
    );
}
```

### Pattern 4: List Item Actions

```jsx
const [updating, setUpdating] = useState({});

const handleAction = async (id) => {
    try {
        setUpdating((prev) => ({ ...prev, [id]: true }));
        await api.updateItem(id);
        // Update local state
    } finally {
        setUpdating((prev) => ({ ...prev, [id]: false }));
    }
};

// In JSX
<button disabled={updating[item.id]}>
    {updating[item.id] ? "Saving..." : "Save"}
</button>;
```

---

## 🐛 Debugging Tips

### Enable Debug Mode

Add to `.env.local`:

```
VITE_DEBUG=true
```

### Console Logging

```jsx
console.log("Data:", data);
console.error("Error:", error);
console.warn("Warning:", warning);
```

### React Developer Tools

1. Install [React DevTools](https://react-devtools-tutorial.vercel.app/)
2. Open DevTools in browser
3. Go to "Components" tab
4. Inspect component state and props

### Network Inspection

1. Open browser DevTools (F12)
2. Go to "Network" tab
3. Perform actions
4. Inspect API requests/responses

---

## 📝 Environment Variables

Create `.env.local` in server root:

```
VITE_APP_NAME=FreyaShop
VITE_API_URL=http://localhost:8000/api
```

Access in code:

```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 🚀 Build for Production

```bash
npm run build
```

Output goes to `public/build/`

The built files will be used by Laravel for production.

---

## 🧪 Testing Workflow

### 1. Start Backend

```bash
cd server
php artisan serve
```

### 2. Start Frontend (separate terminal)

```bash
cd server
npm run dev
```

### 3. Test in Browser

```
http://localhost:8000  # Laravel (if using php artisan serve)
http://localhost:5173  # Vite dev server (if using npm run dev)
```

### 4. Test API Calls

- Open DevTools Network tab
- Perform actions
- Check requests/responses

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Lucide Icons**: https://lucide.dev
- **Inertia.js**: https://inertiajs.com
- **Sonner Toast**: https://sonner.emilkowal.ski/

---

## ✅ Pre-Production Checklist

- [ ] All pages load without errors
- [ ] API calls work correctly
- [ ] Responsive design checked on mobile
- [ ] Toast notifications working
- [ ] Form validation working
- [ ] Error states handled
- [ ] Loading states working
- [ ] Icons displaying correctly
- [ ] No console errors
- [ ] Test flow: Cart → Checkout → Orders
- [ ] Test both payment methods
- [ ] Test error scenarios

---

## 💡 Tips & Tricks

**Tip 1**: Use `route()` helper for navigation

```jsx
<Link href={route("cart")}>Go to cart</Link>
```

**Tip 2**: Structure API calls for reusability

```jsx
// Good
const items = await itemsAPI.getItems();

// Avoid
const items = await axios.get("/api/items");
```

**Tip 3**: Always handle loading state

```jsx
<button disabled={submitting}>{submitting ? "Loading..." : "Submit"}</button>
```

**Tip 4**: Extract components for reusability

```jsx
// Instead of inline JSX, create component
<CartItemComponent item={item} />
```

**Tip 5**: Use error boundaries

```jsx
try {
    // API call
} catch (error) {
    toast.error(error.response?.data?.message || "Error");
}
```

---

**Created**: 2026-03-12  
**Frontend Framework**: React 18.2  
**Status**: ✅ Ready for Development
