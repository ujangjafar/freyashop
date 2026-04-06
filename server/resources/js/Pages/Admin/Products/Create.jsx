import PageTitle from "@/Components/atoms/PageTitle";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { useForm } from "@inertiajs/react";
import React, { useEffect } from "react";
import slugify from "slugify";

export default function Create() {
    const { data, setData, errors, processing, post } = useForm({
        title: "",
        slug: "",
        product_images: [],
    });

    useEffect(() => {
        if (data?.title) {
            setData("slug", slugify(data.title, { lower: true }));
        }
    }, [data?.title]);

const handleSubmit = (e) => {
    e.preventDefault();

    post(route("dashboard.products.store"), {
        forceFormData: true,
    });
};

    return (
        <DashboardLayout>
            <div className="text-black">
                <PageTitle
                    title="Create New Product"
                    links={[
                        {
                            title: "Products",
                            active: false,
                            url: "/dashboard/products",
                        },
                        { title: "Create New Product", active: true },
                    ]}
                />

                <div className="mt-8 bg-[#1a1a1a] border border-white/[0.05] rounded-2xl shadow-2xl overflow-hidden">
                    <div className="p-10">
                        <h2 className="text-lg font-medium mb-10 text-[#D4AF37] tracking-[0.2em] uppercase border-l-4 border-[#D4AF37] pl-4">
                            Form Create New Product
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            {/* Product Title */}
                            <div className="flex flex-col gap-3">
                                <label className="text-white text-[11px] font-bold uppercase tracking-[0.2em] ml-1">
                                    Product Title
                                </label>
                                <input
                                    type="text"
                                    value={data?.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    className="w-full bg-[#121212] border border-white/10 text-white py-4 px-5 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all placeholder:text-neutral-700"
                                    placeholder="Enter product title..."
                                />
                                {errors.title && (
                                    <span className="text-red-500 text-xs mt-1">
                                        {errors.title}
                                    </span>
                                )}
                            </div>

                            {/* Product Slug */}
                            <div className="flex flex-col gap-3">
                                <label className="text-white text-[11px] font-bold uppercase tracking-[0.2em] ml-1">
                                    Product Slug (Automatic)
                                </label>
                                <input
                                    type="text"
                                    value={data?.slug}
                                    readOnly
                                    className="w-full bg-[#0a0a0a] border border-white/5 text-neutral-500 py-4 px-5 rounded-xl cursor-not-allowed outline-none"
                                />
                                {errors.slug && (
                                    <span className="text-red-500 text-xs mt-1">
                                        {errors.slug}
                                    </span>
                                )}
                            </div>

                            {/* Product Images */}
                            <div className="flex flex-col gap-3">
                                <label className="text-white text-[11px] font-bold uppercase tracking-[0.2em] ml-1">
                                    Product Images
                                </label>

                                <input
                                    type="file"
                                    multiple
                                    onChange={(e) =>
                                        setData(
                                            "product_images",
                                            e.target.files,
                                        )
                                    }
                                    className="w-full bg-[#121212] border border-white/10 text-white py-3 px-4 rounded-xl"
                                />

                                {errors.product_images && (
                                    <span className="text-red-500 text-xs mt-1">
                                        {errors.product_images}
                                    </span>
                                )}
                            </div>

                            <div className="mt-12 pt-8 border-t border-white/[0.05] text-right">
                                <button
                                    className={`px-12 py-4 rounded-xl font-bold tracking-[0.2em] uppercase text-xs transition-all duration-300 ${
                                        processing
                                            ? "bg-neutral-800 text-neutral-600 cursor-not-allowed"
                                            : "bg-[#D4AF37] hover:bg-[#B8962E] text-black shadow-[0_10px_20px_-10px_rgba(212,175,55,0.4)] active:scale-95"
                                    }`}
                                    disabled={processing}
                                >
                                    {processing ? "Saving..." : "Save Product"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
