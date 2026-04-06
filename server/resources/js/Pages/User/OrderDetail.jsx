import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import {
    AlertCircle,
    CheckCircle,
    Clock,
    Package,
    Truck,
    Home,
    Copy,
    Loader,
    Upload,
    Image,
    X,
    Printer,
} from "lucide-react";
import { toast } from "sonner";
import BaseLayout from "Layouts/BaseLayout";
import PageTitle from "Components/atoms/PageTitle";
import { ordersAPI } from "utils/api";
import { getProductImageUrl } from "utils/imageHelper";

const ORDER_STATUS = {
    1: { label: "Pending Payment", color: "warning", icon: Clock },
    2: { label: "Processing", color: "info", icon: Package },
    3: { label: "Ready to Ship", color: "info", icon: Package },
    4: { label: "Shipped", color: "info", icon: Truck },
    5: { label: "Completed", color: "success", icon: CheckCircle },
    6: { label: "Cancelled", color: "error", icon: AlertCircle },
};

const INVOICE_STATUS = {
    1: { label: "Unpaid", color: "warning" },
    2: { label: "Paid", color: "success" },
    3: { label: "Expired", color: "error" },
    4: { label: "Failed", color: "error" },
    5: { label: "Manual Pending", color: "warning" },
    6: { label: "Waiting Verification", color: "info" },
};
export default function OrderDetail({ orderCode }) {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        fetchOrder();
    }, [orderCode]);

    const fetchOrder = async () => {
        try {
            setLoading(true);
            const response = await ordersAPI.getOrderDetail(orderCode);
            setOrder(response.data.data);
        } catch (error) {
            console.error("Error fetching order:", error);
            toast.error(
                error.response?.data?.message || "Failed to load order",
            );
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                toast.error("File size too large (max 2MB)");
                return;
            }
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        try {
            setUploading(true);
            const formData = new FormData();
            formData.append("payment_proof", selectedFile);

            await ordersAPI.uploadPaymentProof(order.order_code, formData);
            toast.success("Payment proof uploaded successfully!");
            setPreview(null);
            setSelectedFile(null);
            fetchOrder(); // Refresh data
        } catch (error) {
            console.error("Upload error:", error);
            toast.error(
                error.response?.data?.message || "Failed to upload proof",
            );
        } finally {
            setUploading(false);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
    };

    const downloadInvoicePDF = () => {
        try {
            window.location.href = `/orders/${order?.order_code}/invoice`;
            toast.success("Invoice PDF downloaded");
        } catch (error) {
            console.error("Download error:", error);
            toast.error("Failed to download invoice");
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
                        <span>Loading order details...</span>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    if (!order) {
        return (
            <BaseLayout>
                <div className="container max-w-4xl mx-auto px-4 py-8">
                    <PageTitle title="Order Not Found" />
                    <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
                        <div className="flex items-start gap-3">
                            <AlertCircle
                                size={20}
                                className="text-red-600 flex-shrink-0 mt-0.5"
                            />
                            <div>
                                <p className="font-semibold text-red-900">
                                    Order not found
                                </p>
                                <Link
                                    href={route("orders")}
                                    className="text-red-700 underline hover:text-red-800 mt-1 inline-block"
                                >
                                    Back to orders
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    const orderStatusInfo = ORDER_STATUS[order.status] || ORDER_STATUS["1"];
    const invoiceStatusInfo =
        INVOICE_STATUS[order.invoice?.status] || INVOICE_STATUS["1"];
    const StatusIcon = orderStatusInfo.icon;

    return (
        <BaseLayout>
            <div className="container max-w-4xl mx-auto px-4 py-8">
                <PageTitle title={`Order ${order.order_code}`} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Header */}
                        <div className="bg-white rounded-lg border border-neutral-200 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <h2 className="text-2xl font-bold text-neutral-900">
                                        Order Details
                                    </h2>
                                    <button
                                        onClick={downloadInvoicePDF}
                                        className="flex items-center gap-2 px-3 py-2 text-sm bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded transition-colors"
                                    >
                                        <Printer size={16} />
                                        Print Invoice
                                    </button>
                                </div>
                                <button
                                    onClick={() =>
                                        copyToClipboard(order.order_code)
                                    }
                                    className="flex items-center gap-2 px-3 py-1 text-sm bg-neutral-100 hover:bg-neutral-200 rounded transition-colors"
                                >
                                    <Copy size={16} />
                                    {order.order_code}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Order Date
                                    </p>
                                    <p className="text-sm font-semibold text-neutral-900 mt-1">
                                        {new Date(
                                            order.order_date,
                                        ).toLocaleDateString("id-ID")}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Status
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <StatusIcon
                                            size={18}
                                            className="text-yellow-600"
                                        />
                                        <p className="text-sm font-semibold text-neutral-900">
                                            {orderStatusInfo.label}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Payment
                                    </p>
                                    <p className="text-sm font-semibold text-neutral-900 mt-1">
                                        {order.payment_method === "online"
                                            ? "💳 Online"
                                            : "🏦 Manual Transfer"}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Payment Status
                                    </p>
                                    <p className="text-sm font-semibold text-neutral-900 mt-1">
                                        {invoiceStatusInfo.label}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Payment Info Alert */}
                        {order.payment_method === "manual" &&
                            order.invoice?.status === "5" && (
                                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                                    <div className="flex gap-3">
                                        <AlertCircle
                                            size={20}
                                            className="text-blue-600 flex-shrink-0 mt-0.5"
                                        />
                                        <div>
                                            <p className="font-semibold text-blue-900">
                                                Manual Payment Pending
                                            </p>
                                            <p className="text-sm text-blue-800 mt-1">
                                                Please transfer Rp{" "}
                                                {order.grand_total?.toLocaleString(
                                                    "id-ID",
                                                )}{" "}
                                                to the store's bank account
                                                listed below. Once transferred,
                                                please upload your payment proof
                                                for verification.
                                            </p>

                                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="bg-white p-4 rounded-lg border border-blue-200">
                                                    <p className="text-xs text-neutral-500 font-semibold uppercase">
                                                        Bank BCA
                                                    </p>
                                                    <div className="flex items-center justify-between mt-1">
                                                        <span className="font-mono font-bold text-neutral-900">
                                                            1234 5678 90
                                                        </span>
                                                        <button
                                                            onClick={() =>
                                                                copyToClipboard(
                                                                    "1234567890",
                                                                )
                                                            }
                                                            className="text-blue-600 hover:text-blue-800"
                                                        >
                                                            <Copy size={16} />
                                                        </button>
                                                    </div>
                                                    <p className="text-xs text-neutral-600 mt-1">
                                                        A/N Freya Shop
                                                    </p>
                                                </div>

                                                <div className="bg-white p-4 rounded-lg border border-blue-200">
                                                    <p className="text-xs text-neutral-500 font-semibold uppercase">
                                                        Bank Mandiri
                                                    </p>
                                                    <div className="flex items-center justify-between mt-1">
                                                        <span className="font-mono font-bold text-neutral-900">
                                                            0987 6543 21
                                                        </span>
                                                        <button
                                                            onClick={() =>
                                                                copyToClipboard(
                                                                    "0987654321",
                                                                )
                                                            }
                                                            className="text-blue-600 hover:text-blue-800"
                                                        >
                                                            <Copy size={16} />
                                                        </button>
                                                    </div>
                                                    <p className="text-xs text-neutral-600 mt-1">
                                                        A/N Freya Shop
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Upload Section */}
                                            <div className="mt-6 border-t border-blue-200 pt-4">
                                                <p className="font-semibold text-blue-900 mb-3">
                                                    Upload Payment Proof
                                                </p>

                                                {!preview ? (
                                                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-blue-300 rounded-lg cursor-pointer bg-white hover:bg-neutral-50 transition-colors">
                                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                            <Upload
                                                                className="text-blue-500 mb-2"
                                                                size={24}
                                                            />
                                                            <p className="text-sm text-neutral-500">
                                                                <span className="font-semibold">
                                                                    Click to
                                                                    upload
                                                                </span>{" "}
                                                                or drag and drop
                                                            </p>
                                                            <p className="text-xs text-neutral-400 mt-1">
                                                                PNG, JPG (MAX.
                                                                2MB)
                                                            </p>
                                                        </div>
                                                        <input
                                                            type="file"
                                                            className="hidden"
                                                            accept="image/*"
                                                            onChange={
                                                                handleFileChange
                                                            }
                                                        />
                                                    </label>
                                                ) : (
                                                    <div className="relative group rounded-lg overflow-hidden border-2 border-blue-500 max-w-xs mx-auto">
                                                        <img
                                                            src={preview}
                                                            alt="Preview"
                                                            className="w-full h-auto object-contain"
                                                        />
                                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                                            <button
                                                                onClick={
                                                                    handleUpload
                                                                }
                                                                disabled={
                                                                    uploading
                                                                }
                                                                className="p-2 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors disabled:opacity-50"
                                                                title="Upload"
                                                            >
                                                                {uploading ? (
                                                                    <Loader
                                                                        className="animate-spin"
                                                                        size={
                                                                            20
                                                                        }
                                                                    />
                                                                ) : (
                                                                    <Upload
                                                                        size={
                                                                            20
                                                                        }
                                                                    />
                                                                )}
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    setPreview(
                                                                        null,
                                                                    );
                                                                    setSelectedFile(
                                                                        null,
                                                                    );
                                                                }}
                                                                disabled={
                                                                    uploading
                                                                }
                                                                className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors disabled:opacity-50"
                                                                title="Cancel"
                                                            >
                                                                <X size={20} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}

                                                {preview && (
                                                    <button
                                                        onClick={handleUpload}
                                                        disabled={uploading}
                                                        className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                                    >
                                                        {uploading ? (
                                                            <>
                                                                <Loader
                                                                    size={18}
                                                                    className="animate-spin"
                                                                />
                                                                Uploading...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Upload
                                                                    size={18}
                                                                />
                                                                Submit Payment
                                                                Proof
                                                            </>
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                        {/* Waiting Verification Info */}
                        {order.invoice?.status === "6" && (
                            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                                <div className="flex gap-3">
                                    <Clock
                                        size={20}
                                        className="text-yellow-600 flex-shrink-0 mt-0.5"
                                    />
                                    <div>
                                        <p className="font-semibold text-yellow-900">
                                            Waiting for Verification
                                        </p>
                                        <p className="text-sm text-yellow-800 mt-1">
                                            Your payment proof has been
                                            uploaded. Our team will verify it
                                            shortly. You will be notified once
                                            it's confirmed.
                                        </p>
                                        {order.invoice?.payment_proof && (
                                            <div className="mt-4">
                                                <p className="text-xs text-neutral-500 font-semibold mb-2">
                                                    Uploaded Proof:
                                                </p>
                                                <a
                                                    href={`/${order.invoice.payment_proof}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-yellow-200 rounded text-sm text-yellow-700 hover:bg-yellow-50 transition-colors"
                                                >
                                                    <Image size={16} />
                                                    View Proof
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Order Items */}
                        <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
                            <div className="p-4 bg-neutral-50 border-b border-neutral-200">
                                <h3 className="font-semibold text-neutral-900">
                                    Order Items
                                </h3>
                            </div>

                            <div className="divide-y divide-neutral-200">
                                {order.orderItems?.map((item) => (
                                    <div
                                        key={item.id}
                                        className="p-4 hover:bg-neutral-50 transition-colors"
                                    >
                                        <div className="flex gap-4">
                                            <div className="w-16 h-16 bg-neutral-100 rounded overflow-hidden flex-shrink-0">
                                                <img
                                                    src={getProductImageUrl({
                                                        ...item.product,
                                                        product_thumbnail:
                                                            item.product_thumbnail,
                                                    })}
                                                    alt={item.product_title}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.target.src =
                                                            "/placeholder-product.jpg";
                                                    }}
                                                />
                                            </div>

                                            <div className="flex-grow">
                                                <h4 className="font-semibold text-neutral-900">
                                                    {item.product_title}
                                                </h4>
                                                <p className="text-sm text-neutral-500 mt-1">
                                                    Qty: {item.qty}
                                                </p>
                                            </div>

                                            <div className="text-right">
                                                <p className="font-semibold text-neutral-900">
                                                    Rp{" "}
                                                    {item.product_price?.toLocaleString(
                                                        "id-ID",
                                                    )}
                                                </p>
                                                <p className="text-sm text-neutral-500">
                                                    Subtotal: Rp{" "}
                                                    {item.subtotal?.toLocaleString(
                                                        "id-ID",
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="bg-white rounded-lg border border-neutral-200 p-6">
                            <h3 className="font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                                <Truck size={20} />
                                Shipping Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Shipping Address
                                    </p>
                                    <div className="mt-2 text-sm text-neutral-700">
                                        <p className="font-semibold">
                                            {
                                                order.shipping_address_detail
                                                    ?.city
                                            }
                                            ,{" "}
                                            {
                                                order.shipping_address_detail
                                                    ?.province
                                            }
                                        </p>
                                        <p className="mt-1">
                                            {
                                                order.shipping_address_detail
                                                    ?.address
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Shipping Method
                                    </p>
                                    <div className="mt-2 text-sm">
                                        <p className="font-semibold text-neutral-900">
                                            {order.shipping_detail?.name}
                                        </p>
                                        <p className="text-neutral-600">
                                            {
                                                order.shipping_detail
                                                    ?.service_name
                                            }
                                        </p>
                                        <p className="text-yellow-600 font-semibold mt-2">
                                            Rp{" "}
                                            {order.shipping_cost?.toLocaleString(
                                                "id-ID",
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {order.resi_code && (
                                <div className="mt-4 pt-4 border-t border-neutral-200">
                                    <p className="text-xs text-neutral-500 uppercase font-semibold">
                                        Tracking Number
                                    </p>
                                    <button
                                        onClick={() =>
                                            copyToClipboard(order.resi_code)
                                        }
                                        className="mt-2 flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 rounded transition-colors"
                                    >
                                        <code className="font-mono font-semibold">
                                            {order.resi_code}
                                        </code>
                                        <Copy size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="h-fit space-y-6">
                        {/* Order Summary */}
                        <div className="bg-white rounded-lg border border-neutral-200 p-6 sticky top-24">
                            <h3 className="text-lg font-semibold text-neutral-900 mb-6">
                                Order Summary
                            </h3>

                            <div className="space-y-3 pb-4 border-b border-neutral-200">
                                <div className="flex justify-between">
                                    <span className="text-neutral-600">
                                        Subtotal
                                    </span>
                                    <span className="font-semibold">
                                        Rp{" "}
                                        {order.subtotal?.toLocaleString(
                                            "id-ID",
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-neutral-600">
                                        Tax (11%)
                                    </span>
                                    <span className="font-semibold">
                                        Rp {order.tax?.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-neutral-600">
                                        Shipping
                                    </span>
                                    <span className="font-semibold">
                                        Rp{" "}
                                        {order.shipping_cost?.toLocaleString(
                                            "id-ID",
                                        )}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-4">
                                <div className="flex justify-between items-end">
                                    <span className="font-semibold text-neutral-900">
                                        Total
                                    </span>
                                    <span className="text-2xl font-bold text-yellow-600">
                                        Rp{" "}
                                        {order.grand_total?.toLocaleString(
                                            "id-ID",
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-2">
                            <Link
                                href={route("orders")}
                                className="w-full block text-center px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold rounded-lg transition-colors"
                            >
                                Back to Orders
                            </Link>
                            <Link
                                href={route("home")}
                                className="w-full block text-center px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </BaseLayout>
    );
}
