import React from "react";

export default function HomeCategories() {
    const categories = ["Living Room", "Work Space", "Bedroom"];
    return (
        <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map((cat, i) => (
                    <div
                        key={i}
                        className="group relative aspect-video overflow-hidden rounded-2xl bg-neutral-200 cursor-pointer border border-black/[0.03]"
                    >
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500 z-10"></div>
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                            <h3 className="text-white text-xl font-light italic tracking-widest">
                                {cat}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
