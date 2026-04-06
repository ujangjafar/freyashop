import React from "react";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-neutral-950 font-sans selection:bg-yellow-600/30">
            {/* Background Decorative Element */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-yellow-600/20 blur-[120px] rounded-full"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-neutral-800/50 blur-[120px] rounded-full"></div>
            </div>

            {/* Logo Section */}
            <div className="relative z-10 mb-12 transform hover:scale-105 transition-transform duration-700">
                <Link href="/" className="flex flex-col items-center gap-4">
                    <div className="bg-white text-black w-14 h-14 flex items-center justify-center font-black italic rounded-2xl shadow-[0_0_50px_rgba(255,255,255,0.1)] text-2xl">
                        D
                    </div>
                    <span className="tracking-[0.8em] text-[10px] uppercase font-bold text-white/40 ml-2">
                        Dyola Luxury
                    </span>
                </Link>
            </div>

            {/* Form Container */}
            <div className="relative z-10 w-full sm:max-w-md px-10 py-12 bg-white/[0.02] backdrop-blur-3xl border border-white/5 shadow-2xl rounded-[2.5rem] overflow-hidden">
                {/* Garis aksen emas di bagian atas container */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent"></div>

                <div className="relative">{children}</div>
            </div>

            {/* Footer Simple */}
            <div className="relative z-10 mt-12">
                <p className="text-[8px] uppercase tracking-[0.5em] text-white/20 font-medium">
                    Private & Confidential Access
                </p>
            </div>
        </div>
    );
}
