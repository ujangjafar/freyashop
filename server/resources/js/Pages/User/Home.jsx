import React, { useState } from "react";
import { Head, Link, usePage, router } from "@inertiajs/react";
import { toast } from "sonner";
import BaseLayout from "Layouts/BaseLayout";
import { getProductImageUrl } from "utils/imageHelper";

/* ==========================================
   HERO SECTION
========================================== */
const HomeHero = () => (
    <section
        id="top"
        className="relative h-[70vh] md:h-[90vh] flex items-center justify-center overflow-hidden bg-black"
    >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070')] bg-cover bg-center opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

        <div className="relative z-10 text-center space-y-8 px-6">
            <div className="space-y-2">
                <p className="text-yellow-500 text-[10px] md:text-xs uppercase tracking-[1em] font-black">
                    New Collection 2026
                </p>

                <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-light tracking-tighter text-white italic leading-none">
                    Dyola{" "}
                    <span className="not-italic font-black text-yellow-600">
                        Couture.
                    </span>
                </h1>
            </div>

            <a
                href="#products"
                className="inline-block px-8 py-3 md:px-12 md:py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] hover:bg-yellow-600 transition-all"
            >
                Discover Lookbook
            </a>
        </div>
    </section>
);

/* ==========================================
   ABOUT DYOLA (VISUAL UPDATED: BROWN/GOLD THEME)
========================================== */
const AboutDyola = () => (
    <section className="max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.6em] text-yellow-600 font-black">
                Our Story
            </p>

            <h2 className="text-3xl md:text-5xl font-light italic tracking-tight leading-tight">
                Crafted Elegance <br /> For Modern Identity
            </h2>

            <div className="w-20 h-[2px] bg-yellow-600"></div>

            <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
                Dyola Couture menghadirkan koleksi fashion modern yang
                menggabungkan desain minimalis dengan detail elegan. Setiap
                koleksi dirancang untuk menciptakan karakter, kepercayaan diri,
                dan identitas yang kuat bagi setiap individu yang mengenakannya.
            </p>

            <p className="text-neutral-500 text-sm leading-relaxed">
                Terinspirasi dari gaya klasik Eropa dan sentuhan modern, Dyola
                menjadi simbol fashion yang berkelas namun tetap nyaman dipakai
                dalam berbagai kesempatan.
            </p>

            <a
                href="#products"
                className="inline-block mt-4 px-8 py-3 bg-black text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-yellow-600 transition"
            >
                Explore Collection
            </a>
        </div>

        <div className="relative">
            {/* Visual Luxury: Brown/Earth Tone Dress (Non-Hijab) */}
            <div className="relative overflow-hidden shadow-2xl group">
                <img
                    src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1972"
                    className="w-full h-[500px] object-cover transition-transform duration-[3s] group-hover:scale-110"
                    alt="Dyola Luxury Brown Editorial"
                />
                <div className="absolute inset-0 flex items-center justify-center border-[20px] border-white/10 m-4">
                    <div className="text-white/20 text-6xl font-black italic tracking-widest select-none">
                        DYOLA
                    </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent"></div>
            </div>

            <div className="absolute -bottom-10 -left-10 bg-white shadow-2xl p-8 hidden md:block border-t-4 border-yellow-600">
                <p className="text-[9px] uppercase tracking-[0.6em] text-neutral-400 mb-2">
                    Established
                </p>
                <p className="text-3xl font-black italic text-neutral-900">
                    2026
                </p>
            </div>
        </div>
    </section>
);

/* ==========================================
   FEATURES
========================================== */
const LuxuryFeatures = () => (
    <section className="bg-neutral-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
                <div className="text-yellow-600 text-3xl font-black">01</div>
                <h3 className="text-sm uppercase tracking-[0.3em] font-black">
                    Premium Quality
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                    Material terbaik dengan standar kualitas tinggi untuk
                    memastikan kenyamanan dan ketahanan produk.
                </p>
            </div>

            <div className="space-y-4">
                <div className="text-yellow-600 text-3xl font-black">02</div>
                <h3 className="text-sm uppercase tracking-[0.3em] font-black">
                    Elegant Design
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                    Desain minimalis modern yang menghadirkan kesan eksklusif
                    dan stylish.
                </p>
            </div>

            <div className="space-y-4">
                <div className="text-yellow-600 text-3xl font-black">03</div>
                <h3 className="text-sm uppercase tracking-[0.3em] font-black">
                    Trusted Brand
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                    Dyola Couture berkomitmen menghadirkan fashion berkualitas
                    untuk pelanggan modern.
                </p>
            </div>
        </div>
    </section>
);

/* ==========================================
   CATEGORIES
========================================== */
const FashionCategories = ({ categories = [] }) => {
    return (
        <section
            id="categories"
            className="max-w-7xl mx-auto px-6 md:px-8 py-16"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {categories.map((cat, i) => (
                    <div
                        key={i}
                        className="group relative aspect-[3/4] overflow-hidden bg-neutral-900 cursor-pointer shadow-2xl"
                    >
                        <img
                            src={cat.media_url ? cat.media_url : cat.img || ""}
                            className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-[2s]"
                            alt={cat.title}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>

                        <div className="absolute bottom-10 left-0 w-full text-center">
                            <h3 className="text-white text-sm md:text-lg font-light italic tracking-[0.3em] uppercase">
                                {cat.title}
                            </h3>

                            <div className="h-[1px] w-0 group-hover:w-12 bg-yellow-600 mx-auto mt-2 transition-all"></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

/* ==========================================
   PRODUCT GRID
========================================== */
const ProductGrid = ({ products = [] }) => {
    const { auth } = usePage().props;
    const [isAdding, setIsAdding] = useState(false);
    // Taruh di dalam ProductGrid, sebelum return
    if (products.length > 0 && products[0].media?.length > 0) {
        console.log("Media object keys:", Object.keys(products[0].media[0]));
        console.log("Full media[0]:", products[0].media[0]);
    }
    const handleAddToCart = (id, productName) => {
        // Check if user is authenticated
        if (!auth?.user) {
            toast.error("Please login to add items to cart");
            router.visit("/login");
            return;
        }

        setIsAdding(true);

        // Use Inertia's router.post which automatically handles CSRF and session
        router.post(
            "/cart",
            { product_id: id, quantity: 1 },
            {
                onSuccess: () => {
                    toast.success(`${productName || "Product"} added to cart!`);
                    setTimeout(() => {
                        router.visit("/cart");
                    }, 500);
                },
                onError: (errors) => {
                    console.error("Cart error:", errors);
                    // Errors object structure: { fieldName: ["error message"] }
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-12 md:gap-y-16">
            {products.length > 0 ? (
                products.map((product) => (
                    <div key={product.id} className="group">
                        {/* Clickable image area → Product Detail */}
                        <Link href={`/products/${product.id}`} className="block">
                            <div className="relative aspect-[2/3] bg-neutral-100 overflow-hidden mb-6 shadow-sm group-hover:shadow-xl transition-all duration-700 cursor-pointer">
                                {product.media?.length > 0 ||
                                (product.product_images &&
                                    product.product_images.length > 0) ? (
                                    <img
                                        src={getProductImageUrl(product)}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                        alt={product.title}
                                        onError={(e) => {
                                            e.target.src =
                                                "/placeholder-product.jpg";
                                        }}
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[8px] uppercase tracking-widest text-neutral-400 italic bg-[#f4f4f4]">
                                        No Preview
                                    </div>
                                )}

                                {/* Hover overlay: View Detail */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                                    <span className="text-white text-[9px] uppercase tracking-[0.5em] font-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/60 px-4 py-2">
                                        View Detail
                                    </span>
                                </div>
                            </div>
                        </Link>

                        <div className="space-y-1 text-center">
                            <p className="text-yellow-700 text-[8px] uppercase tracking-[0.3em] font-black">
                                {product.categories?.[0]?.title ||
                                    "Ready to Wear"}
                            </p>

                            {/* Clickable title → Product Detail */}
                            <Link href={`/products/${product.id}`}>
                                <h3 className="text-xs md:text-sm font-medium uppercase tracking-tight text-neutral-800 hover:text-yellow-700 transition-colors cursor-pointer">
                                    {product.title}
                                </h3>
                            </Link>

                            <p className="text-xs font-serif italic text-neutral-500">
                                IDR{" "}
                                {new Intl.NumberFormat("id-ID").format(
                                    product.price || 0,
                                )}
                            </p>

                            {/* Add to Cart button (always visible below info) */}
                            <div className="pt-3">
                                <button
                                    onClick={() =>
                                        handleAddToCart(
                                            product.id,
                                            product.title,
                                        )
                                    }
                                    disabled={isAdding}
                                    className="w-full py-2 bg-black text-white text-[8px] font-bold uppercase tracking-widest hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    {isAdding ? "Adding..." : "Add to Bag"}
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="col-span-full py-20 text-center opacity-30 tracking-[1em] uppercase text-[9px]">
                    Awaiting Collection...
                </div>
            )}
        </div>
    );
};;

/* ==========================================
   MAIN PAGE
========================================== */
export default function Home({ auth = {}, products = [], categories = [] }) {
    // Ambil CSRF token dari meta tag
    const csrf =
        typeof document !== "undefined"
            ? document.querySelector("meta[name=csrf-token]")?.content
            : "";
    return (
        <BaseLayout csrf={csrf}>
            <div className="bg-neutral-50 text-neutral-900 font-sans scroll-smooth">
                <Head title="Dyola Couture" />

                <HomeHero />

                <AboutDyola />

                <LuxuryFeatures />

                <FashionCategories categories={categories} />

                <section
                    id="products"
                    className="max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32"
                >
                    <div className="flex flex-col items-center mb-16 md:mb-20 space-y-4">
                        <h2 className="text-2xl md:text-5xl font-light italic tracking-tighter uppercase">
                            Our Essential Pieces
                        </h2>

                        <div className="h-[2px] w-20 bg-yellow-600"></div>
                    </div>

                    <ProductGrid products={products} />
                </section>

                <footer className="bg-white border-t border-neutral-100 py-16 md:py-20 text-center">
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
