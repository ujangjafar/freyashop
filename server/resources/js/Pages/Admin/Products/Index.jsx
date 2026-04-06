import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { formatThousand, withCurrency } from "@/utils";
import { Link, router } from "@inertiajs/react";

export default function Index({ products }) {
    const { data, ...pagination } = products;

    const handleSearch = (value) => {
        router.get(route("dashboard.products.index", { search: value }));
    };

    const handleDelete = (id) => {
        if (!confirm("Are you sure ?")) return;
        router.delete(route("dashboard.products.destroy", id));
    };

    return (
        <DashboardLayout>
            <div className="text-white">
                <PageTitle
                    title="Products"
                    links={[{ title: "Products", active: true }]}
                    btnTitle="Add New Product"
                    btnLink="/dashboard/products/create"
                />

                <div className="mt-8 bg-[#151515] border border-white/[0.05] rounded-3xl shadow-2xl overflow-hidden">
                    <div className="p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em]">
                                Luxury Inventory
                            </h2>
                        </div>

                        <div className="custom-luxury-table">
                            <DataTable
                                searchable={true}
                                handleSearch={handleSearch}
                                dataSource={data}
                                columns={[
                                    {
                                        title: "NO",
                                        dataIndex: "no",
                                        render: (_, index) => (
                                            <span className="opacity-40 text-sm font-semibold text-black tracking-wide">
                                                {pagination.from + index}
                                            </span>
                                        ),
                                    },
                                    {
                                        title: "PRODUCT",
                                        dataIndex: "media_url",
                                        render: (_, __, record) => {
                                            // Ambil gambar pertama dari array product_images
                                            const hasImage =
                                                Array.isArray(
                                                    record.product_images,
                                                ) &&
                                                record.product_images.length >
                                                    0;

                                            const imagePath = hasImage
                                                ? record.product_images[0]
                                                : "https://placehold.co/400x300/1a1a1a/D4AF37?text=No+Image";

                                            return (
                                                <div className="relative group">
                                                    <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37]/20 to-transparent rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                                                    <img
                                                        className="relative w-[110px] h-[80px] object-cover rounded-xl border border-white/10"
                                                        src={imagePath}
                                                        alt="product"
                                                        onError={(e) => {
                                                            e.target.src =
                                                                "https://placehold.co/400x300/1a1a1a/D4AF37?text=No+Image";
                                                        }}
                                                    />
                                                </div>
                                            );
                                        },
                                    },
                                    {
                                        title: "DETAILS",
                                        dataIndex: "name",
                                        render: (text, _, record) => (
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold text-black tracking-wide">
                                                    {text}
                                                </span>
                                                <span className="text-[10px] text-black uppercase tracking-widest">
                                                    {record.slug}
                                                </span>
                                            </div>
                                        ),
                                    },
                                    {
                                        title: "VALUATION",
                                        dataIndex: "price",
                                        render: (_, __, record) => (
                                            <div className="text-xs">
                                                {record?.sale_price ? (
                                                    <div className="flex flex-col">
                                                        <s className="text-white/20">
                                                            {withCurrency(
                                                                formatThousand(
                                                                    record.price,
                                                                ),
                                                            )}
                                                        </s>
                                                        <span className="text-[#D4AF37] font-bold text-sm tracking-tight">
                                                            {withCurrency(
                                                                formatThousand(
                                                                    record.sale_price,
                                                                ),
                                                            )}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-white/80 font-bold tracking-tight">
                                                        {withCurrency(
                                                            formatThousand(
                                                                record.price,
                                                            ),
                                                        )}
                                                    </span>
                                                )}
                                            </div>
                                        ),
                                    },
                                    {
                                        title: "ACTIONS",
                                        dataIndex: "id",
                                        render: (value) => (
                                            <div className="flex items-center gap-6">
                                                <Link
                                                    href={route(
                                                        "dashboard.products.edit",
                                                        value,
                                                    )}
                                                    className="group relative"
                                                >
                                                    <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                                                        Edit
                                                    </span>
                                                    <div className="h-[1px] w-0 group-hover:w-full bg-white transition-all duration-300"></div>
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(value)
                                                    }
                                                    className="text-red-400/50 hover:text-red-400 text-[10px] font-black uppercase tracking-[0.2em] transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        ),
                                    },
                                ]}
                                pagination={pagination}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                :global(.custom-luxury-table table) {
                    background: transparent !important;
                    border-collapse: separate !important;
                    border-spacing: 0 12px !important;
                }
                :global(.custom-luxury-table thead th) {
                    color: #d4af37 !important;
                    font-size: 10px !important;
                    letter-spacing: 0.2em !important;
                    border: none !important;
                    padding-bottom: 20px !important;
                    opacity: 0.8;
                }
                :global(.custom-luxury-table tbody tr) {
                    background-color: #1c1c1c !important;
                    transition: all 0.3s ease !important;
                }
                :global(.custom-luxury-table tbody tr:hover) {
                    background-color: #222 !important;
                    transform: translateY(-2px);
                    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
                }
                :global(.custom-luxury-table td) {
                    border: none !important;
                    padding: 16px !important;
                }
                :global(.custom-luxury-table td:first-child) {
                    border-radius: 16px 0 0 16px !important;
                }
                :global(.custom-luxury-table td:last-child) {
                    border-radius: 0 16px 16px 0 !important;
                }
                :global(.custom-luxury-table input) {
                    background: #111 !important;
                    border: 1px solid white/5 !important;
                    color: white !important;
                    padding: 10px 20px !important;
                    border-radius: 12px !important;
                }
            `}</style>
        </DashboardLayout>
    );
}
