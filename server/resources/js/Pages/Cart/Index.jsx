import { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import { AlertCircle, ShoppingCart, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import BaseLayout from "Layouts/BaseLayout";
import CartItemComponent from "Components/atoms/CartItem";

export default function CartIndex() {
    const { cartItems = [] } = usePage().props;
    // Ambil CSRF token dari meta tag
    const csrf =
        typeof document !== "undefined"
            ? document.querySelector("meta[name=csrf-token]")?.content
            : "";
    const [cart, setCart] = useState(cartItems);
    const [updating, setUpdating] = useState({});

    const handleUpdateQuantity = async (cartId, quantity) => {
        try {
            setUpdating((prev) => ({ ...prev, [cartId]: true }));

            router.post(
                `/cart/${cartId}/update`,
                { quantity },
                {
                    onSuccess: () => {
                        setCart((prev) =>
                            prev.map((item) =>
                                item.id === cartId
                                    ? { ...item, quantity }
                                    : item,
                            ),
                        );
                        toast.success("Cart updated");
                    },
                    onError: (errors) => {
                        console.error("Error updating cart:", errors);
                        toast.error("Failed to update cart");
                    },
                    onFinish: () => {
                        setUpdating((prev) => ({ ...prev, [cartId]: false }));
                    },
                },
            );
        } catch (error) {
            console.error("Error updating cart:", error);
            setUpdating((prev) => ({ ...prev, [cartId]: false }));
        }
    };

    const handleDeleteItem = async (cartId) => {
        try {
            setUpdating((prev) => ({ ...prev, [cartId]: true }));

            router.post(
                `/cart/${cartId}/delete`,
                {},
                {
                    onSuccess: () => {
                        setCart((prev) =>
                            prev.filter((item) => item.id !== cartId),
                        );
                        toast.success("Item removed from cart");
                    },
                    onError: (errors) => {
                        console.error("Error deleting cart item:", errors);
                        toast.error("Failed to remove item");
                    },
                    onFinish: () => {
                        setUpdating((prev) => ({ ...prev, [cartId]: false }));
                    },
                },
            );
        } catch (error) {
            console.error("Error deleting cart item:", error);
            setUpdating((prev) => ({ ...prev, [cartId]: false }));
        }
    };

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => {
        const price =
            item.price ||
            (item.product?.sale_price ?? item.product?.price) ||
            0;
        return sum + price * item.quantity;
    }, 0);

    const tax = subtotal * 0.11;
    const estimatedTotal = subtotal + tax;

    // Empty state
    if (cart.length === 0) {
        return (
            <BaseLayout csrf={csrf}>
                <div className="container max-w-6xl mx-auto px-4 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-neutral-900">
                            Shopping Cart
                        </h1>
                    </div>
                    <div className="flex items-center justify-center py-16">
                        <div className="text-center">
                            <ShoppingCart
                                size={48}
                                className="mx-auto text-neutral-300 mb-4"
                            />
                            <p className="text-neutral-500 mb-6">
                                Your cart is empty
                            </p>
                        </div>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    return (
        <BaseLayout csrf={csrf}>
            <div className="container max-w-6xl mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-neutral-900">
                        Shopping Cart
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
                            <div className="p-4 bg-neutral-50 border-b border-neutral-200">
                                <p className="font-semibold text-neutral-900">
                                    {cart.length} item
                                    {cart.length !== 1 ? "s" : ""} in cart
                                </p>
                            </div>

                            <div>
                                {cart.map((item) => (
                                    <CartItemComponent
                                        key={item.id}
                                        item={item}
                                        onUpdate={handleUpdateQuantity}
                                        onDelete={handleDeleteItem}
                                        loading={updating[item.id] || false}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="h-fit">
                        <div className="bg-white rounded-lg border border-neutral-200 p-6 sticky top-24">
                            <h3 className="text-lg font-semibold text-neutral-900 mb-6">
                                Order Summary
                            </h3>

                            <div className="space-y-3 pb-6 border-b border-neutral-200">
                                <div className="flex justify-between items-center">
                                    <span className="text-neutral-600">
                                        Subtotal
                                    </span>
                                    <span className="font-semibold">
                                        Rp {subtotal.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-neutral-600">
                                        Tax (11%)
                                    </span>
                                    <span className="font-semibold">
                                        Rp {tax.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-yellow-600">
                                    <span>Shipping</span>
                                    <span className="font-semibold">TBD</span>
                                </div>
                            </div>

                            <div className="pt-4 mb-6">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-neutral-900">
                                        Total (excl. shipping)
                                    </span>
                                    <span className="text-xl font-bold text-yellow-600">
                                        Rp{" "}
                                        {estimatedTotal.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                <p className="text-xs text-neutral-500 mt-2">
                                    Shipping cost will be calculated at checkout
                                </p>
                            </div>

                            <Link
                                href={route("checkout")}
                                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                            >
                                Proceed to Checkout
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </BaseLayout>
    );
}
