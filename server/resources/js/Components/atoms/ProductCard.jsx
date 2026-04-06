import React, { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import { ShoppingCart, Loader } from "lucide-react";
import { toast } from "sonner";

export default function ProductCard({ product }) {
    const { auth } = usePage().props;
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = (e) => {
        e.preventDefault();

        // Check if user is authenticated
        if (!auth?.user) {
            toast.error("Please login to add items to cart");
            router.visit("/login");
            return;
        }

        setIsAdding(true);

        // Use Inertia's router.post which handles CSRF and session auth
        router.post(
            "/cart",
            { product_id: product.id, quantity: 1 },
            {
                onSuccess: () => {
                    toast.success(
                        `${product.name || "Product"} added to cart!`,
                    );
                    setTimeout(() => {
                        router.visit("/cart");
                    }, 500);
                },
                onError: (errors) => {
                    console.error("Cart error:", errors);
                    const errorMsg =
                        errors.message?.[0] ||
                        Object.values(errors)[0]?.[0] ||
                        "Failed to add to cart";
                    toast.error(errorMsg);
                },
                onFinish: () => {
                    setIsAdding(false);
                },
            },
        );
    };

    return (
        <Link
            href={`/products/${product.slug}`}
            className="group cursor-pointer block"
        >
            <div className="aspect-[4/5] bg-white rounded-[2rem] mb-8 overflow-hidden border border-black/[0.03] group-hover:shadow-3xl group-hover:shadow-black/5 transition-all duration-1000 relative">
                {/* Product Image */}
                {product.media?.length > 0 ? (
                    <img
                        src={`/storage/${product.media[0].path}`}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        alt={product.name}
                    />
                ) : (
                    <div className="w-full h-full bg-neutral-100 flex items-center justify-center italic text-neutral-400 text-xs">
                        No Image Available
                    </div>
                )}

                {/* Add to Cart Button - Overlay */}
                <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full shadow-md hover:shadow-lg transition-all opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 duration-300"
                >
                    {isAdding ? (
                        <Loader
                            size={20}
                            className="animate-spin text-yellow-600"
                        />
                    ) : (
                        <ShoppingCart size={20} className="text-yellow-600" />
                    )}
                </button>
            </div>

            {/* Product Info */}
            <div className="space-y-3 px-2">
                <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                        <p className="text-[9px] tracking-[0.4em] uppercase font-bold text-yellow-600 mb-1">
                            {product.category?.name || "Collection"}
                        </p>
                        <h3 className="text-xl font-light group-hover:text-yellow-600 transition-colors uppercase tracking-tight line-clamp-2">
                            {product.name}
                        </h3>
                    </div>
                </div>

                {/* Price */}
                <div className="pt-2 border-t border-black/5">
                    {product.sale_price ? (
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-neutral-400 line-through">
                                IDR{" "}
                                {new Intl.NumberFormat("id-ID").format(
                                    product.price,
                                )}
                            </span>
                            <p className="text-lg font-bold text-yellow-600">
                                IDR{" "}
                                {new Intl.NumberFormat("id-ID").format(
                                    product.sale_price,
                                )}
                            </p>
                        </div>
                    ) : (
                        <p className="text-lg font-bold">
                            IDR{" "}
                            {new Intl.NumberFormat("id-ID").format(
                                product.price,
                            )}
                        </p>
                    )}
                </div>

                {/* View Details Button */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        window.location.href = `/products/${product.slug}`;
                    }}
                    className="w-full py-3 mt-4 border border-black/10 rounded-xl text-[9px] uppercase tracking-[0.3em] font-black hover:bg-black hover:text-white transition-all opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-500"
                >
                    View Details
                </button>
            </div>
        </Link>
    );
}
