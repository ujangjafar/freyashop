import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, router } from "@inertiajs/react";

export default function Index({ categories }) {
    const { data, ...pagination } = categories;

    const handleSearch = (value) => {
        router.get(
            route("dashboard.categories.index", {
                search: value,
            }),
        );
    };

    const handleDelete = (id) => {
        const confirmed = confirm("Are you sure?");
        if (!confirmed) return;

        router.delete(route("dashboard.categories.destroy", id));
    };

    return (
        <DashboardLayout>
            <div>
                <PageTitle
                    title="Categories"
                    links={[
                        {
                            title: "Categories",
                            active: false,
                            url: "/dashboard/categories",
                        },
                    ]}
                    btnTitle="Add New Category"
                    btnLink="/dashboard/categories/create"
                />

                {/* Container */}
                <div className="mt-8 bg-[#151515] border border-white/[0.06] rounded-3xl shadow-2xl overflow-hidden">
                    <div className="p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.35em] border-l-4 border-[#D4AF37] pl-4">
                                Category Master List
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
                                        dataIndex: "display_name",
                                        render: (_, index) => (
                                            <span className="text-neutral-400 font-mono text-xs">
                                                {pagination.from + index}
                                            </span>
                                        ),
                                    },
                                    {
                                        title: "PREVIEW",
                                        dataIndex: "media_url",
                                        render: (value) => {
                                            return (
                                                <div className="p-1 bg-[#222] rounded-xl border border-white/5 inline-block shadow-inner">
                                                    <img
                                                        className="w-[110px] h-[80px] object-cover object-center rounded-lg transition-all duration-500 hover:scale-105"
                                                        src={value}
                                                        alt="category"
                                                    />
                                                </div>
                                            );
                                        },
                                    },
                                    {
                                        title: "CATEGORY NAME",
                                        dataIndex: "title",
                                        render: (text) => (
                                            <span className="text-white font-semibold tracking-wide uppercase text-sm">
                                                {text}
                                            </span>
                                        ),
                                    },
                                    {
                                        title: "SLUG",
                                        dataIndex: "slug",
                                        render: (text) => (
                                            <span className="text-[#D4AF37] text-[11px] font-mono tracking-tight">
                                                /{text}
                                            </span>
                                        ),
                                    },
                                    {
                                        title: "ACTIONS",
                                        dataIndex: "id",
                                        render: (value) => {
                                            return (
                                                <div className="flex items-center gap-6">
                                                    <Link
                                                        href={route(
                                                            "dashboard.categories.edit",
                                                            value,
                                                        )}
                                                        className="group relative"
                                                    >
                                                        <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                                                            Edit
                                                        </span>

                                                        <div className="h-[1px] w-0 group-hover:w-full bg-[#D4AF37] transition-all duration-300"></div>
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(value)
                                                        }
                                                        className="text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-[0.2em] transition"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            );
                                        },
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
                    border-spacing: 0 10px !important;
                }

                :global(.custom-luxury-table thead th) {
                    color: #d4af37 !important;
                    font-size: 10px !important;
                    letter-spacing: 0.25em !important;
                    border: none !important;
                    padding-bottom: 20px !important;
                    opacity: 0.85;
                }

                :global(.custom-luxury-table tbody tr) {
                    background-color: #1c1c1c !important;
                    transition: all 0.35s ease !important;
                }

                :global(.custom-luxury-table tbody tr:hover) {
                    background-color: #222 !important;
                    transform: translateY(-2px);
                    box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.8);
                }

                :global(.custom-luxury-table td) {
                    border: none !important;
                    padding: 16px !important;
                    color: #ffffff !important;
                }

                :global(.custom-luxury-table td:first-child) {
                    border-radius: 16px 0 0 16px !important;
                }

                :global(.custom-luxury-table td:last-child) {
                    border-radius: 0 16px 16px 0 !important;
                }

                :global(.custom-luxury-table input) {
                    background: #111 !important;
                    border: 1px solid rgba(212, 175, 55, 0.3) !important;
                    color: #d4af37 !important;
                    border-radius: 12px !important;
                }

                :global(.custom-luxury-table .search-input) {
                    padding: 12px 20px !important;
                    font-size: 12px !important;
                }
            `}</style>
        </DashboardLayout>
    );
}
