import React, { useState } from "react";
import { Head, Link, usePage, router } from "@inertiajs/react";
import { toast } from "sonner";
import BaseLayout from "Layouts/BaseLayout";
import { getProductImageUrl } from "utils/imageHelper";

export default function ProductDetail({ product = {} }) {
    const { auth } = usePage().props;
    const [isAdding, setIsAdding] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);

    const csrf =
        typeof document !== "undefined"
            ? document.querySelector("meta[name=csrf-token]")?.content
            : "";

    let allImages = [];

    if (product.media && Array.isArray(product.media) && product.media.length > 0) {
        product.media.forEach((m) => {
            let fp = m.file_path || m.path;
            if (fp) {
                if (fp.startsWith("http")) allImages.push(fp);
                else if (fp.startsWith("/")) allImages.push(fp);
                else if (fp.includes("uploads/")) allImages.push(`/storage/${fp}`);
                else allImages.push(`/storage/uploads/products/${fp}`);
            }
        });
    }

    if (product.product_images) {
        let pi = product.product_images;
        if (typeof pi === "string") {
            try { pi = JSON.parse(pi); } catch (e) { pi = [pi]; }
        }
        if (Array.isArray(pi)) {
            pi.forEach((fp) => {
                if (fp) {
                    if (fp.startsWith("http")) allImages.push(fp);
                    else if (fp.startsWith("/")) allImages.push(fp);
                    else if (fp.includes("uploads/")) allImages.push(`/storage/${fp}`);
                    else allImages.push(`/storage/${fp}`);
                }
            });
        }
    }

    // Remove duplicates
    allImages = [...new Set(allImages)];

    const handleAddToCart = () => {
        if (!auth?.user) {
            toast.error("Please login to add items to cart");
            router.visit("/login");
            return;
        }

        setIsAdding(true);

        router.post(
            "/cart",
            { product_id: product.id, quantity: 1 },
            {
                onSuccess: () => {
                    toast.success(`${product.title || "Product"} added to cart!`);
                    setTimeout(() => {
                        router.visit("/cart");
                    }, 500);
                },
                onError: (errors) => {
                    const errorMsg =
                        errors.message?.[0] ||
                        Object.values(errors)[0]?.[0] ||
                        "Failed to add to cart";
                    toast.error(errorMsg);
                },
                onFinish: () => {
                    setIsAdding(false);
                },
            }
        );
    };

    return (
        <BaseLayout csrf={csrf}>
            <Head title={`${product.title || "Product"} — Dyola Couture`} />

            <div className="bg-neutral-50 text-neutral-900 font-sans min-h-screen">

                {/* Breadcrumb */}
                <div className="max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-2">
                    <nav className="flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                        <Link href="/home" className="hover:text-yellow-600 transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-neutral-600">{product.title}</span>
                    </nav>
                </div>

                {/* Main Content */}
                <section className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

                        {/* === IMAGE GALLERY === */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden shadow-xl">
                                {allImages.length > 0 ? (
                                    <img
                                        src={allImages[selectedImage]}
                                        alt={product.title}
                                        className="w-full h-full object-cover transition-all duration-700"
                                        onError={(e) => {
                                            e.target.src = "/placeholder-product.jpg";
                                        }}
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[8px] uppercase tracking-widest text-neutral-400 italic bg-[#f4f4f4]">
                                        No Preview
                                    </div>
                                )}

                                {/* Category badge */}
                                {product.categories?.[0]?.title && (
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1">
                                        <span className="text-[8px] uppercase tracking-[0.3em] text-yellow-700 font-black">
                                            {product.categories[0].title}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnail strip */}
                            {allImages.length > 1 && (
                                <div className="flex gap-3 overflow-x-auto pb-2">
                                    {allImages.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImage(idx)}
                                            className={`flex-shrink-0 w-20 h-24 overflow-hidden border-2 transition-all ${
                                                selectedImage === idx
                                                    ? "border-yellow-600"
                                                    : "border-transparent opacity-60 hover:opacity-100"
                                            }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`${product.title} ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.src = "/placeholder-product.jpg";
                                                }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* === PRODUCT INFO === */}
                        <div className="space-y-8 md:pt-4">
                            {/* Category */}
                            <p className="text-yellow-700 text-[9px] uppercase tracking-[0.5em] font-black">
                                {product.categories?.[0]?.title || "Ready to Wear"}
                            </p>

                            {/* Title */}
                            <div className="space-y-3">
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-light italic tracking-tight leading-tight">
                                    {product.title}
                                </h1>
                                <div className="w-16 h-[2px] bg-yellow-600" />
                            </div>

                            {/* Price */}
                            <div>
                                <p className="text-2xl md:text-3xl font-serif italic text-neutral-800">
                                    IDR{" "}
                                    {new Intl.NumberFormat("id-ID").format(product.price || 0)}
                                </p>
                            </div>

                            {/* Description */}
                            {product.description && (
                                <div className="space-y-3 border-t border-neutral-200 pt-6">
                                    <p className="text-[9px] uppercase tracking-[0.5em] text-neutral-400 font-black">
                                        Description
                                    </p>
                                    <div
                                        className="text-neutral-600 leading-relaxed text-sm md:text-base product-description"
                                        dangerouslySetInnerHTML={{ __html: product.description }}
                                    />
                                </div>
                            )}

                            {/* Stock info */}
                            <div className="flex items-center gap-2">
                                <div
                                    className={`w-2 h-2 rounded-full ${
                                        (product.stock || 0) > 0
                                            ? "bg-green-500"
                                            : "bg-red-400"
                                    }`}
                                />
                                <span className="text-[9px] uppercase tracking-[0.4em] text-neutral-500">
                                    {(product.stock || 0) > 0
                                        ? `In Stock (${product.stock} available)`
                                        : "Out of Stock"}
                                </span>
                            </div>

                            {/* CTA Buttons */}
                            <div className="space-y-3 pt-2">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={isAdding || (product.stock || 0) === 0}
                                    className="w-full py-4 bg-black text-white text-[10px] font-black uppercase tracking-[0.5em] hover:bg-yellow-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
                                >
                                    {isAdding ? "Adding to Bag..." : "Add to Bag"}
                                </button>

                                <Link
                                    href="/home"
                                    className="block w-full py-4 border border-neutral-300 text-center text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 hover:border-black hover:text-black transition-all duration-300"
                                >
                                    ← Back to Collection
                                </Link>
                            </div>

                            {/* Detail info */}
                            <div className="border-t border-neutral-100 pt-6 space-y-3">
                                {product.weight && (
                                    <div className="flex justify-between text-[9px] uppercase tracking-[0.3em]">
                                        <span className="text-neutral-400">Weight</span>
                                        <span className="text-neutral-700 font-bold">{product.weight} g</span>
                                    </div>
                                )}
                                {product.sku && (
                                    <div className="flex justify-between text-[9px] uppercase tracking-[0.3em]">
                                        <span className="text-neutral-400">SKU</span>
                                        <span className="text-neutral-700 font-bold">{product.sku}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-[9px] uppercase tracking-[0.3em]">
                                    <span className="text-neutral-400">Brand</span>
                                    <span className="text-neutral-700 font-bold italic">Dyola Couture</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-white border-t border-neutral-100 py-16 text-center mt-20">
                    <h3 className="text-xl font-black italic tracking-[0.5em] mb-6 uppercase">
                        Dyola
                    </h3>
                    <p className="text-neutral-400 text-[9px] uppercase tracking-[0.8em]">
                        Milan — Paris — Jakarta
                    </p>
                    <p className="text-neutral-300 text-[8px] uppercase tracking-[0.4em] mt-10">
                        © 2026 Dyola Couture
                    </p>
                </footer>
            </div>
        </BaseLayout>
    );
}
