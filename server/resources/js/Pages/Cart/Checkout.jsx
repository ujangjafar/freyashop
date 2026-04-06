import { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    AlertCircle,
    ChevronRight,
    CheckCircle,
    Loader,
    Plus,
    MapPin,
} from "lucide-react";
import { toast } from "sonner";
import BaseLayout from "Layouts/BaseLayout";
import PaymentMethodSelector from "Components/atoms/PaymentMethodSelector";
import ShippingMethodSelector from "Components/atoms/ShippingMethodSelector";
import FormInput from "Components/atoms/FormInput";
import {
    cartAPI,
    checkoutAPI,
    shippingAPI,
    userAddressAPI,
    userDetailAPI,
} from "utils/api";

export default function Checkout() {
    const { cartItems = [] } = usePage().props;
    // State
    const [cart, setCart] = useState(cartItems);
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Form states
    const [paymentMethod, setPaymentMethod] = useState("online");
    const [userDetail, setUserDetail] = useState({
        billing_name: "",
        billing_email: "",
        billing_phone: "",
        billing_address: "",
    });
    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);

    // Shipping states
    const [shippingMethods, setShippingMethods] = useState([]);
    const [selectedShippingMethod, setSelectedShippingMethod] = useState(null);
    const [calculatingShipping, setCalculatingShipping] = useState(false);

    // Add Address form state
    const [showAddAddressForm, setShowAddAddressForm] = useState(false);
    const [savingAddress, setSavingAddress] = useState(false);
    const [newAddress, setNewAddress] = useState({
        title: "",
        shipping_name: "",
        shipping_phone: "",
        shipping_email: "",
        shipping_province_name: "",
        shipping_city_name: "",
        shipping_address: "",
        shipping_subdistrict_name: "",
    });

    // Step 1: Load initial data
    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = async () => {
        try {
            setLoading(true);
            const [detailRes, addressesRes] = await Promise.all([
                userDetailAPI.getUserDetail(),
                userAddressAPI.getAddresses(),
            ]);

            setUserDetail(detailRes.data.data || {});
            const addrs = addressesRes.data.data || [];
            setAddresses(addrs);
            if (addrs.length === 0) {
                setShowAddAddressForm(true);
            }

            if (cartItems.length === 0) {
                toast.error("Cart is empty");
            }
        } catch (error) {
            console.error("Error loading data:", error);
            toast.error("Failed to load checkout data");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveAddress = async () => {
        if (
            !newAddress.shipping_province_name ||
            !newAddress.shipping_city_name
        ) {
            toast.error("Please fill in province and city");
            return;
        }
        try {
            setSavingAddress(true);
            const res = await userAddressAPI.createAddress(newAddress);
            // Reload addresses
            const addressesRes = await userAddressAPI.getAddresses();
            const updatedAddrs = addressesRes.data.data || [];
            setAddresses(updatedAddrs);
            if (updatedAddrs.length > 0) {
                setSelectedAddressId(updatedAddrs[updatedAddrs.length - 1].id);
            }
            setShowAddAddressForm(false);
            setNewAddress({
                title: "",
                shipping_name: "",
                shipping_phone: "",
                shipping_email: "",
                shipping_province_name: "",
                shipping_city_name: "",
                shipping_address: "",
                shipping_subdistrict_name: "",
            });
            toast.success("Address saved!");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to save address",
            );
        } finally {
            setSavingAddress(false);
        }
    };

    // Calculate weight and shipping
    const handleCalculateShipping = async () => {
        if (!selectedAddressId) {
            toast.error("Please select a shipping address");
            return;
        }

        try {
            setCalculatingShipping(true);

            // Calculate total weight
            const totalWeight = cart.reduce((sum, item) => {
                return sum + (item.product?.weight || 0) * item.quantity;
            }, 0);

            // Get selected address
            const selectedAddress = addresses.find(
                (a) => a.id === parseInt(selectedAddressId),
            );

            // If address has a city_id (from Rajaongkir), use API to calculate
            if (selectedAddress?.shipping_city_id) {
                const response = await shippingAPI.calculateCost(
                    selectedAddress.shipping_city_id,
                    totalWeight,
                );
                setShippingMethods(response.data.data || []);
                toast.success("Shipping methods loaded");
            } else {
                // Fallback: use static courier options (JNE, J&T, SiCepat)
                setShippingMethods([
                    {
                        code: "jne",
                        name: "JNE",
                        services: [
                            {
                                name: "REG",
                                cost: [{ value: 9000, etd: "2-3" }],
                            },
                            {
                                name: "OKE",
                                cost: [{ value: 7000, etd: "3-5" }],
                            },
                            {
                                name: "YES",
                                cost: [{ value: 19000, etd: "1-2" }],
                            },
                        ],
                    },
                    {
                        code: "jnt",
                        name: "J&T Express",
                        services: [
                            { name: "EZ", cost: [{ value: 8000, etd: "2-3" }] },
                        ],
                    },
                    {
                        code: "sicepat",
                        name: "SiCepat",
                        services: [
                            {
                                name: "BEST",
                                cost: [{ value: 8500, etd: "2-3" }],
                            },
                            {
                                name: "SIUNT",
                                cost: [{ value: 6500, etd: "3-5" }],
                            },
                        ],
                    },
                ]);
                toast.success("Pilih metode pengiriman");
            }
            setStep(3);
        } catch (error) {
            console.error("Error calculating shipping:", error);
            toast.error(
                error.response?.data?.message || "Failed to calculate shipping",
            );
        } finally {
            setCalculatingShipping(false);
        }
    };

    // Submit checkout
    const handleSubmitCheckout = async () => {
        try {
            // Validation
            if (step === 1) {
                if (
                    !userDetail.billing_name ||
                    !userDetail.billing_email ||
                    !userDetail.billing_phone
                ) {
                    toast.error("Please fill in all billing information");
                    return;
                }
                setStep(2);
                return;
            }

            if (step === 2) {
                if (!selectedAddressId) {
                    toast.error("Please select a shipping address");
                    return;
                }
                await handleCalculateShipping();
                return;
            }

            if (step === 3) {
                if (!selectedShippingMethod) {
                    toast.error("Please select a shipping method");
                    return;
                }

                setSubmitting(true);

                // First update user detail if changed
                await userDetailAPI.updateUserDetail(userDetail);

                // Then create order
                const response = await checkoutAPI.checkout({
                    user_address_id: parseInt(selectedAddressId),
                    payment_method: paymentMethod,
                    shipping_method: selectedShippingMethod,
                    notes: "",
                });

                const order = response.data.data;
                const invoice = order.invoice;

                // Clear cart
                await cartAPI.getCart(); // This will be empty now

                // Redirect to appropriate page
                if (paymentMethod === "online" && invoice.payment_url) {
                    // Redirect to Midtrans
                    window.location.href = invoice.payment_url;
                } else {
                    // Redirect to order confirmation
                    window.location.href = route("orders.show", {
                        order_code: order.order_code,
                    });
                }
            }
        } catch (error) {
            console.error("Checkout error:", error);
            toast.error(error.response?.data?.message || "Checkout failed");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <BaseLayout>
                <div className="container max-w-4xl mx-auto px-4 py-8">
                    <div className="flex items-center justify-center py-16">
                        <Loader
                            size={24}
                            className="animate-spin text-yellow-600 mr-2"
                        />
                        <span>Loading checkout...</span>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    if (cart.length === 0) {
        return (
            <BaseLayout>
                <div className="container max-w-4xl mx-auto px-4 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-neutral-900">
                            Checkout
                        </h1>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                        <div className="flex items-start gap-3">
                            <AlertCircle
                                size={20}
                                className="text-yellow-600 flex-shrink-0 mt-0.5"
                            />
                            <div>
                                <p className="font-semibold text-yellow-900">
                                    Your cart is empty
                                </p>
                                <Link
                                    href={route("home")}
                                    className="text-yellow-700 underline hover:text-yellow-800 mt-1 inline-block"
                                >
                                    Return to shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => {
        const price =
            item.price ||
            (item.product?.sale_price ?? item.product?.price) ||
            0;
        return sum + price * item.quantity;
    }, 0);
    const tax = subtotal * 0.11;
    const shippingCost = selectedShippingMethod?.cost || 0;
    const grandTotal = subtotal + tax + shippingCost;

    return (
        <BaseLayout>
            <div className="container max-w-4xl mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-neutral-900">
                        Checkout
                    </h1>
                </div>

                {/* Step Indicator */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        {/* Step 1 */}
                        <div className="flex items-center">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                                    step >= 1
                                        ? "bg-yellow-500 text-white"
                                        : "bg-neutral-200 text-neutral-600"
                                }`}
                            >
                                {step > 1 ? <CheckCircle size={24} /> : "1"}
                            </div>
                            <span
                                className={`ml-2 font-semibold ${step >= 1 ? "text-neutral-900" : "text-neutral-500"}`}
                            >
                                Billing
                            </span>
                        </div>

                        <div
                            className={`flex-grow h-1 mx-2 ${step > 1 ? "bg-yellow-500" : "bg-neutral-200"}`}
                        />

                        {/* Step 2 */}
                        <div className="flex items-center">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                                    step >= 2
                                        ? "bg-yellow-500 text-white"
                                        : "bg-neutral-200 text-neutral-600"
                                }`}
                            >
                                {step > 2 ? <CheckCircle size={24} /> : "2"}
                            </div>
                            <span
                                className={`ml-2 font-semibold ${step >= 2 ? "text-neutral-900" : "text-neutral-500"}`}
                            >
                                Shipping
                            </span>
                        </div>

                        <div
                            className={`flex-grow h-1 mx-2 ${step > 2 ? "bg-yellow-500" : "bg-neutral-200"}`}
                        />

                        {/* Step 3 */}
                        <div className="flex items-center">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                                    step >= 3
                                        ? "bg-yellow-500 text-white"
                                        : "bg-neutral-200 text-neutral-600"
                                }`}
                            >
                                3
                            </div>
                            <span
                                className={`ml-2 font-semibold ${step >= 3 ? "text-neutral-900" : "text-neutral-500"}`}
                            >
                                Payment
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Form */}
                    <div className="lg:col-span-2">
                        {/* Step 1: Billing Information */}
                        {step >= 1 && (
                            <div
                                className={`p-6 bg-white rounded-lg border-2 transition-all ${
                                    step === 1
                                        ? "border-yellow-500 shadow-lg"
                                        : "border-neutral-200"
                                }`}
                            >
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <span className="flex items-center justify-center w-8 h-8 bg-yellow-500 text-white rounded-full text-sm">
                                        1
                                    </span>
                                    Billing Information
                                </h3>

                                <div className="space-y-4">
                                    <FormInput
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                        value={userDetail.billing_name}
                                        onChange={(e) =>
                                            setUserDetail({
                                                ...userDetail,
                                                billing_name: e.target.value,
                                            })
                                        }
                                        disabled={step > 1}
                                    />
                                    <FormInput
                                        label="Email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={userDetail.billing_email}
                                        onChange={(e) =>
                                            setUserDetail({
                                                ...userDetail,
                                                billing_email: e.target.value,
                                            })
                                        }
                                        disabled={step > 1}
                                    />
                                    <FormInput
                                        label="Phone Number"
                                        placeholder="Enter your phone number"
                                        value={userDetail.billing_phone}
                                        onChange={(e) =>
                                            setUserDetail({
                                                ...userDetail,
                                                billing_phone: e.target.value,
                                            })
                                        }
                                        disabled={step > 1}
                                    />
                                </div>

                                {step === 1 && (
                                    <button
                                        onClick={() => handleSubmitCheckout()}
                                        className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                        disabled={submitting}
                                    >
                                        Next: Select Address
                                        <ChevronRight size={18} />
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Step 2: Shipping Address */}
                        {step >= 2 && (
                            <div
                                className={`p-6 bg-white rounded-lg border-2 transition-all ${
                                    step === 2
                                        ? "border-yellow-500 shadow-lg"
                                        : "border-neutral-200"
                                } mt-6`}
                            >
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <span className="flex items-center justify-center w-8 h-8 bg-yellow-500 text-white rounded-full text-sm">
                                        2
                                    </span>
                                    Shipping Address
                                </h3>

                                {addresses.length > 0 ? (
                                    <div className="space-y-3 mb-6">
                                        {addresses.map((address) => (
                                            <label
                                                key={address.id}
                                                className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                                    selectedAddressId ===
                                                    address.id
                                                        ? "border-yellow-500 bg-yellow-50"
                                                        : "border-neutral-200 hover:border-neutral-300"
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="address"
                                                    checked={
                                                        selectedAddressId ===
                                                        address.id
                                                    }
                                                    onChange={() =>
                                                        setSelectedAddressId(
                                                            address.id,
                                                        )
                                                    }
                                                    className="sr-only"
                                                />
                                                <div className="flex-grow">
                                                    <p className="font-semibold text-neutral-900">
                                                        {address.city},{" "}
                                                        {address.province}
                                                    </p>
                                                    <p className="text-sm text-neutral-600 mt-1">
                                                        {address.address}
                                                    </p>
                                                </div>
                                                {selectedAddressId ===
                                                    address.id && (
                                                    <div className="ml-2 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                        <span className="text-white text-xs">
                                                            ✓
                                                        </span>
                                                    </div>
                                                )}
                                            </label>
                                        ))}
                                    </div>
                                ) : null}

                                {/* Add Address Form */}
                                {showAddAddressForm && step === 2 && (
                                    <div className="mt-4 border-2 border-dashed border-yellow-400 rounded-xl p-5 bg-yellow-50 space-y-4">
                                        <h4 className="font-semibold text-yellow-900 flex items-center gap-2">
                                            <MapPin size={16} /> Add Shipping
                                            Address
                                        </h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <FormInput
                                                label="Label (e.g. Home)"
                                                placeholder="Home"
                                                value={newAddress.title}
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        title: e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="Recipient Name"
                                                placeholder="Full name"
                                                value={newAddress.shipping_name}
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_name:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="Phone"
                                                placeholder="08xxxxxxxxxx"
                                                value={
                                                    newAddress.shipping_phone
                                                }
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_phone:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="Email"
                                                type="email"
                                                placeholder="email@example.com"
                                                value={
                                                    newAddress.shipping_email
                                                }
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_email:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="Province"
                                                placeholder="e.g. Jawa Barat"
                                                value={
                                                    newAddress.shipping_province_name
                                                }
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_province_name:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="City"
                                                placeholder="e.g. Kota Bandung"
                                                value={
                                                    newAddress.shipping_city_name
                                                }
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_city_name:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="Subdistrict"
                                                placeholder="Subdistrict name"
                                                value={
                                                    newAddress.shipping_subdistrict_name
                                                }
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_subdistrict_name:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <FormInput
                                                label="Full Address"
                                                placeholder="Street name, building, etc."
                                                value={
                                                    newAddress.shipping_address
                                                }
                                                onChange={(e) =>
                                                    setNewAddress({
                                                        ...newAddress,
                                                        shipping_address:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                        </div>
                                        <div className="flex gap-3 justify-end">
                                            {addresses.length > 0 && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setShowAddAddressForm(
                                                            false,
                                                        )
                                                    }
                                                    className="px-4 py-2 border border-neutral-300 rounded-lg text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={handleSaveAddress}
                                                disabled={savingAddress}
                                                className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
                                            >
                                                {savingAddress ? (
                                                    <>
                                                        <Loader
                                                            size={14}
                                                            className="animate-spin"
                                                        />{" "}
                                                        Saving...
                                                    </>
                                                ) : (
                                                    "Save Address"
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Add New Address button (when user has addresses) */}
                                {!showAddAddressForm && step === 2 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowAddAddressForm(true)
                                        }
                                        className="mt-2 mb-4 flex items-center gap-2 text-sm text-yellow-700 hover:text-yellow-900 transition-colors"
                                    >
                                        <Plus size={16} /> Add new address
                                    </button>
                                )}

                                {step === 2 && (
                                    <button
                                        onClick={handleCalculateShipping}
                                        disabled={
                                            !selectedAddressId ||
                                            calculatingShipping ||
                                            submitting
                                        }
                                        className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        {calculatingShipping ? (
                                            <>
                                                <Loader
                                                    size={18}
                                                    className="animate-spin"
                                                />
                                                Calculating...
                                            </>
                                        ) : (
                                            <>
                                                Calculate Shipping
                                                <ChevronRight size={18} />
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Step 3: Shipping Method & Payment */}
                        {step >= 3 && (
                            <div
                                className={`p-6 bg-white rounded-lg border-2 transition-all ${
                                    step === 3
                                        ? "border-yellow-500 shadow-lg"
                                        : "border-neutral-200"
                                } mt-6`}
                            >
                                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                                    <span className="flex items-center justify-center w-8 h-8 bg-yellow-500 text-white rounded-full text-sm">
                                        3
                                    </span>
                                    Shipping & Payment
                                </h3>

                                <div className="space-y-8">
                                    {/* Shipping Method */}
                                    <ShippingMethodSelector
                                        shippingMethods={shippingMethods}
                                        loading={calculatingShipping}
                                        value={selectedShippingMethod}
                                        onChange={setSelectedShippingMethod}
                                    />

                                    {/* Payment Method */}
                                    <div className="border-t border-neutral-200 pt-8">
                                        <PaymentMethodSelector
                                            value={paymentMethod}
                                            onChange={setPaymentMethod}
                                        />
                                    </div>

                                    {/* Submit */}
                                    {step === 3 && (
                                        <button
                                            onClick={handleSubmitCheckout}
                                            disabled={
                                                !selectedShippingMethod ||
                                                submitting
                                            }
                                            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
                                        >
                                            {submitting
                                                ? "Processing..."
                                                : "Complete Order"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="h-fit">
                        <div className="bg-white rounded-lg border border-neutral-200 p-6 sticky top-24">
                            <h3 className="text-lg font-semibold text-neutral-900 mb-6">
                                Order Summary
                            </h3>

                            {/* Items Preview */}
                            <div className="space-y-2 pb-4 mb-4 border-b border-neutral-200 max-h-64 overflow-y-auto">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex justify-between text-sm"
                                    >
                                        <span className="text-neutral-600 truncate">
                                            {item.product?.title} ×
                                            {item.quantity}
                                        </span>
                                        <span className="font-semibold text-neutral-900 flex-shrink-0">
                                            Rp{" "}
                                            {(
                                                (item.price ||
                                                    item.product?.sale_price ||
                                                    item.product?.price) *
                                                item.quantity
                                            ).toLocaleString("id-ID")}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 pb-4 border-b border-neutral-200">
                                <div className="flex justify-between">
                                    <span className="text-neutral-600">
                                        Subtotal
                                    </span>
                                    <span className="font-semibold">
                                        Rp {subtotal.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-neutral-600">
                                        Tax (11%)
                                    </span>
                                    <span className="font-semibold">
                                        Rp {tax.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                {shippingCost > 0 && (
                                    <div className="flex justify-between">
                                        <span className="text-neutral-600">
                                            Shipping
                                        </span>
                                        <span className="font-semibold">
                                            Rp{" "}
                                            {shippingCost.toLocaleString(
                                                "id-ID",
                                            )}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="pt-4">
                                <div className="flex justify-between items-end">
                                    <span className="font-semibold text-neutral-900">
                                        Total
                                    </span>
                                    <span className="text-2xl font-bold text-yellow-600">
                                        Rp {grandTotal.toLocaleString("id-ID")}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </BaseLayout>
    );
}
