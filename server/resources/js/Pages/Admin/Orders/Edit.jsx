import DataLabel from "@/Components/atoms/DataLabel";
import FormInput from "@/Components/atoms/FormInput";
import FormSelect from "@/Components/atoms/FormSelect";
import PageSection from "@/Components/atoms/PageSection";
import PageTitle from "@/Components/atoms/PageTitle";
import {
    PAYMENT_STATUS_MAPPER,
    STATUS_MAPPER,
    STATUS_OPTIONS,
} from "@/constants";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { formatThousand, parseDateFromUnix, withCurrency } from "@/utils";
import { getProductImageUrl } from "@/utils/imageHelper";
import { router, useForm } from "@inertiajs/react";
import axios from "axios";
import React from "react";
import { BsTruck } from "react-icons/bs";
import { HiOutlinePrinter, HiPrinter } from "react-icons/hi2";
import { toast } from "sonner";

// Bank information configuration
// TODO: Move this to environment configuration or database
const BANK_INFO = {
    bank_name: import.meta.env.VITE_BANK_NAME || "BCA",
    account_number: import.meta.env.VITE_BANK_ACCOUNT || "1234567890",
    account_holder: import.meta.env.VITE_BANK_HOLDER || "PT Freya Shop",
    branch: import.meta.env.VITE_BANK_BRANCH || "Jakarta Pusat",
};

export default function Edit({ order }) {
    const { data, setData, processing, put, errors } = useForm({
        status: order?.status,
        resi_code: order?.resi_code,
        payment_verified: order?.payment_verified_at ? true : false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        put(route("dashboard.orders.update", order.id));
    };

    const checkExpiration = async () => {
        const response = await axios.post(
            "/dashboard/orders/expiration/" + order?.invoice?.id,
        );
        if (response.data.success) {
            window.open(
                order?.invoice?.payment_url,
                "_blank",
                "noopener,noreferrer",
            );
        } else {
            toast.error("Payment link is expired");
            router.reload();
        }
    };

    const downloadInvoicePDF = () => {
        try {
            window.location.href = `/orders/${order?.order_code}/invoice`;
            toast.success("Invoice PDF downloaded");
        } catch (error) {
            toast.error("Failed to download invoice");
        }
    };

    return (
        <DashboardLayout>
            <PageTitle
                title="Orders"
                links={[
                    {
                        title: "Orders",
                        active: false,
                        url: "/dashboard/orders",
                    },
                    {
                        title: `Edit Order : #${order?.order_code}`,
                        active: true,
                        url: "#",
                    },
                ]}
            />
            <PageSection
                title="Order Information"
                header={
                    <div className="flex items-center gap-2">
                        {order?.invoice?.status == "1" && (
                            <button
                                onClick={() => checkExpiration()}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="btn btn-outline btn-sm"
                            >
                                Payment Link
                            </button>
                        )}
                        <button
                            onClick={downloadInvoicePDF}
                            className="btn btn-outline btn-sm flex items-center gap-2"
                        >
                            <HiPrinter size={16} /> Print Invoice
                        </button>
                    </div>
                }
            >
                <div className="grid grid-cols-[40%_60%] gap-12">
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <DataLabel
                            label="Order Code"
                            value={order?.order_code}
                        />
                        <DataLabel
                            label="Order Date"
                            value={order?.order_date}
                        />
                        {order?.invoice?.status == "2" && (
                            <DataLabel
                                label="Paid At"
                                value={parseDateFromUnix(
                                    order?.invoice?.paid_at,
                                )}
                            />
                        )}

                        <DataLabel
                            label="Status"
                            value={
                                STATUS_MAPPER[order?.status]?.label || "Unknown"
                            }
                        />

                        <DataLabel
                            label="Payment Method"
                            value={
                                order?.payment_method === "online"
                                    ? "💳 Online Payment (Midtrans)"
                                    : "🏦 Manual Bank Transfer"
                            }
                        />

                        <DataLabel
                            label="Payment Status"
                            value={
                                PAYMENT_STATUS_MAPPER[order?.invoice?.status]
                                    ?.label || "Unknown"
                            }
                        />

                        {order?.resi_code && (
                            <DataLabel
                                label="No Resi"
                                value={order?.resi_code}
                            />
                        )}

                        {/* Payment Information Section */}
                        {order?.payment_method === "manual" && (
                            <div className="alert alert-info p-3 rounded-lg my-2">
                                <div className="text-sm space-y-2">
                                    <p className="font-semibold text-blue-900">
                                        📋 Informasi Pembayaran Manual
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Bank:
                                        </span>{" "}
                                        {BANK_INFO.bank_name}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            No. Rekening:
                                        </span>{" "}
                                        <span className="font-bold text-lg">
                                            {BANK_INFO.account_number}
                                        </span>
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Nama Penerima:
                                        </span>{" "}
                                        {BANK_INFO.account_holder}
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Cabang:
                                        </span>{" "}
                                        {BANK_INFO.branch}
                                    </p>
                                    <p className="text-xs text-blue-800 pt-2">
                                        <strong>*</strong> Pembelian akan
                                        diproses setelah verifikasi pembayaran
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Payment Verification Checkbox */}
                        {order?.payment_method === "manual" &&
                            order?.invoice?.status !== "2" && (
                                <div className="form-control mt-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                    <label className="cursor-pointer label">
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-success"
                                            checked={data?.payment_verified}
                                            onChange={(e) =>
                                                setData(
                                                    "payment_verified",
                                                    e.target.checked,
                                                )
                                            }
                                        />
                                        <span className="label-text ml-2 font-medium text-yellow-900">
                                            ✓ Verifikasi Pembayaran Diterima
                                        </span>
                                    </label>
                                    <p className="text-xs text-yellow-800 mt-2">
                                        Centang box ini setelah memverifikasi
                                        bukti transfer dari pelanggan
                                    </p>
                                </div>
                            )}

                        <FormSelect
                            label="Edit Status"
                            value={data?.status}
                            onChange={(e) => setData("status", e.target.value)}
                            error={errors?.status}
                            options={STATUS_OPTIONS}
                        />
                        <FormInput
                            label="No Resi (Nomor Resi Pengiriman)"
                            value={data?.resi_code}
                            onChange={(e) =>
                                setData("resi_code", e.target.value)
                            }
                            error={errors?.resi_code}
                            placeholder="Masukkan nomor resi dari kurir"
                            disabled={data?.status != "4"}
                        />
                        <div>
                            <button
                                disabled={processing}
                                type="submit"
                                className="btn btn-success w-full mt-2"
                            >
                                {processing ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </form>
                    <div className="grid grid-cols-2">
                        <div>
                            <p className="mb-3">Billing Information</p>
                            <table className="text-sm">
                                <tbody>
                                    <tr>
                                        <td className="p-1">Name</td>
                                        <td className="font-bold p-1">
                                            {order?.user?.detail?.billing_name}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-1">Email</td>
                                        <td className="font-bold p-1">
                                            {order?.user?.detail?.billing_email}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-1">Phone</td>
                                        <td className="font-bold p-1">
                                            {order?.user?.detail?.billing_phone}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <p className="mb-3">Shipping Information</p>
                            <table className="text-sm">
                                <tbody>
                                    <tr>
                                        <td className="p-1">Name</td>
                                        <td className="font-bold p-1">
                                            {
                                                order?.shipping_address_detail
                                                    ?.shipping_name
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-1 align-top">
                                            Address
                                        </td>
                                        <td className="font-bold p-1">
                                            <span>
                                                {
                                                    order
                                                        ?.shipping_address_detail
                                                        ?.shipping_address
                                                }
                                            </span>
                                            <span>
                                                {
                                                    order
                                                        ?.shipping_address_detail
                                                        ?.shipping_city_name
                                                }{" "}
                                                -{" "}
                                                {
                                                    order
                                                        ?.shipping_address_detail
                                                        ?.shipping_province_name
                                                }
                                            </span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-1">Email</td>
                                        <td className="font-bold p-1">
                                            {
                                                order?.shipping_address_detail
                                                    ?.shipping_email
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-1">Phone</td>
                                        <td className="font-bold p-1">
                                            {
                                                order?.shipping_address_detail
                                                    ?.shipping_phone
                                            }
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </PageSection>
            <PageSection title="Product Information">
                <table className="table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Product Title</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order?.order_items?.map((orderItem, index) => {
                            return (
                                <tr key={orderItem?.id || index}>
                                    <td>{index + 1}</td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={getProductImageUrl({
                                                    ...orderItem?.product,
                                                    product_thumbnail:
                                                        orderItem?.product_thumbnail,
                                                })}
                                                alt="product"
                                                className="w-16 h-16 object-cover rounded shadow-sm"
                                                onError={(e) => {
                                                    e.target.src =
                                                        "/placeholder-product.jpg";
                                                }}
                                            />
                                            <span className="font-medium text-neutral-900">
                                                {orderItem?.product_title}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        {withCurrency(
                                            formatThousand(
                                                orderItem?.product_price,
                                            ),
                                        )}
                                    </td>
                                    <td>{orderItem?.qty}x</td>
                                    <td>
                                        {withCurrency(
                                            formatThousand(orderItem?.subtotal),
                                        )}
                                    </td>
                                </tr>
                            );
                        })}

                        <tr>
                            <td colSpan={4} className="text-right font-bold">
                                Sub total
                            </td>
                            <td>
                                {withCurrency(formatThousand(order?.subtotal))}
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={4} className="text-right font-bold">
                                <span className="flex items-center justify-end gap-2">
                                    <BsTruck /> Shipping Service:{" "}
                                    {order?.shipping_detail?.name} -{" "}
                                    {order?.shipping_detail?.service_name} (
                                    {order?.shipping_detail?.etd}
                                    Days)
                                </span>
                            </td>
                            <td>
                                {withCurrency(
                                    formatThousand(order?.shipping_cost),
                                )}
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={4} className="text-right font-bold">
                                Tax (11%)
                            </td>
                            <td>{withCurrency(formatThousand(order?.tax))}</td>
                        </tr>
                        <tr>
                            <td
                                colSpan={4}
                                className="text-right font-bold text-xl"
                            >
                                Grand Total
                            </td>
                            <td className="text-xl font-bold">
                                {withCurrency(
                                    formatThousand(order?.grand_total),
                                )}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </PageSection>
        </DashboardLayout>
    );
}
