import React from "react";

export default function HomeImageItem() {
    return (
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-neutral-900">
                {/* Gambar banner dari folder public kamu */}
                <div className="absolute inset-0 bg-[url('/assets/images/banner-1.png')] bg-cover bg-center opacity-60 transition-transform duration-[10s] hover:scale-110"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#FAFAFA]"></div>
            </div>

            <div className="relative z-10 text-center space-y-8">
                <h1 className="text-7xl md:text-[10rem] font-light tracking-tighter text-white italic leading-none">
                    Elevated{" "}
                    <span className="not-italic font-black text-yellow-600 drop-shadow-sm">
                        Living.
                    </span>
                </h1>
                <p className="text-white/60 text-[10px] uppercase tracking-[1em] font-medium">
                    Curated Interior Masterpieces
                </p>
            </div>
        </section>
    );
}
