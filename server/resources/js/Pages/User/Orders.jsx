import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { FileText, ChevronRight, Loader, Download } from "lucide-react";
import { toast } from "sonner";
import BaseLayout from "Layouts/BaseLayout";
import PageTitle from "Components/atoms/PageTitle";
import { ordersAPI } from "utils/api";

const ORDER_STATUS = {
    1: { label: "Pending Payment", badge: "warning" },
    2: { label: "Processing", badge: "info" },
    3: { label: "Ready to Ship", badge: "info" },
    4: { label: "Shipped", badge: "info" },
    5: { label: "Completed", badge: "success" },
    6: { label: "Cancelled", badge: "error" },
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchOrders();
    }, [page]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await ordersAPI.getOrders({ page });
            setOrders(response.data.data?.data || []);
        } catch (error) {
            console.error("Error fetching orders:", error);
            toast.error(
                error.response?.data?.message || "Failed to load orders",
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async (orderCode) => {
        try {
            const response = await fetch(`/orders/${orderCode}/invoice`, {
                method: "GET",
                headers: {
                    Accept: "application/pdf",
                },
            });

            if (!response.ok) throw new Error("Failed");

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = `invoice-${orderCode}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (error) {
            toast.error("Gagal download struk");
        }
    };

    if (loading && orders.length === 0) {
        return (
            <BaseLayout>
                <div className="container max-w-4xl mx-auto px-4 py-8">
                    <div className="flex items-center justify-center py-16">
                        <Loader
                            size={24}
                            className="animate-spin text-yellow-600 mr-2"
                        />
                        <span>Loading orders...</span>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    if (orders.length === 0 && !loading) {
        return (
            <BaseLayout>
                <div className="container max-w-4xl mx-auto px-4 py-8">
                    <PageTitle title="My Orders" />

                    <div className="flex items-center justify-center py-16 bg-neutral-50 rounded-lg border border-neutral-200">
                        <div className="text-center">
                            <FileText
                                size={48}
                                className="mx-auto text-neutral-300 mb-4"
                            />
                            <p className="text-neutral-900 font-semibold mb-2">
                                No orders yet
                            </p>
                            <p className="text-neutral-500 mb-6">
                                You haven't placed any orders yet.
                            </p>
                            <Link
                                href={route("home")}
                                className="inline-flex items-center gap-2 px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors"
                            >
                                Start Shopping
                                <ChevronRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </BaseLayout>
        );
    }

    return (
        <BaseLayout>
            <div className="container max-w-4xl mx-auto px-4 py-8">
                <PageTitle title="My Orders" />

                <div className="space-y-4">
                    {orders.map((order) => {
                        const statusInfo =
                            ORDER_STATUS[order.status] || ORDER_STATUS["1"];

                        return (
                            <Link
                                key={order.id}
                                href={route("orders.show", {
                                    order_code: order.order_code,
                                })}
                                className="block group"
                            >
                                <div className="bg-white border border-neutral-200 rounded-lg hover:shadow-lg hover:border-yellow-300 transition-all p-4">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase font-semibold">
                                                Order Code
                                            </p>
                                            <p className="font-mono font-semibold text-neutral-900 mt-1 group-hover:text-yellow-600">
                                                {order.order_code}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase font-semibold">
                                                Date
                                            </p>
                                            <p className="font-semibold text-neutral-900 mt-1">
                                                {new Date(
                                                    order.order_date,
                                                ).toLocaleDateString("id-ID")}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase font-semibold">
                                                Status
                                            </p>
                                            <span
                                                className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${
                                                    statusInfo.badge ===
                                                    "warning"
                                                        ? "bg-yellow-100 text-yellow-800"
                                                        : statusInfo.badge ===
                                                            "success"
                                                          ? "bg-green-100 text-green-800"
                                                          : statusInfo.badge ===
                                                              "error"
                                                            ? "bg-red-100 text-red-800"
                                                            : "bg-blue-100 text-blue-800"
                                                }`}
                                            >
                                                {statusInfo.label}
                                            </span>
                                        </div>

                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase font-semibold">
                                                Total
                                            </p>
                                            <p className="font-bold text-yellow-600 mt-1 text-lg">
                                                Rp{" "}
                                                {order.grand_total?.toLocaleString(
                                                    "id-ID",
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    {/* ITEMS */}
                                    <div className="mt-4 pt-4 border-t border-neutral-100">
                                        <p className="text-xs text-neutral-500 uppercase font-semibold mb-2">
                                            Items
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {order.orderItems
                                                ?.slice(0, 3)
                                                .map((item, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="text-xs bg-neutral-100 px-2 py-1 rounded"
                                                    >
                                                        {item.product_title}
                                                    </span>
                                                ))}
                                            {order.orderItems?.length > 3 && (
                                                <span className="text-xs bg-neutral-100 px-2 py-1 rounded">
                                                    +
                                                    {order.orderItems.length -
                                                        3}{" "}
                                                    more
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* DOWNLOAD BUTTON */}
                                    <div className="mt-4 flex justify-end">
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleDownload(
                                                    order.order_code,
                                                );
                                            }}
                                            className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-black text-white rounded-lg hover:bg-neutral-800"
                                        >
                                            <Download size={16} />
                                            Download Struk
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </BaseLayout>
    );
}
