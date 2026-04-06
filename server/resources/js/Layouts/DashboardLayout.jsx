import React, { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";

export default function DashboardLayout({ children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const logout = () => {
        router.post("/logout");
    };

    return (
        <div className="min-h-screen bg-[#F8F8F8] flex font-sans text-neutral-900">
            {/* SIDEBAR */}
            <aside
                className={`${isSidebarOpen ? "w-64" : "w-20"} bg-black transition-all duration-500 flex flex-col z-50 shadow-2xl`}
            >
                <div className="h-24 flex items-center justify-center border-b border-white/10">
                    <div className="bg-yellow-600 text-black w-8 h-8 flex items-center justify-center font-black italic text-lg shadow-lg shadow-yellow-600/20">
                        D
                    </div>

                    {isSidebarOpen && (
                        <span className="ml-3 tracking-[0.35em] text-[10px] uppercase font-black text-white">
                            Dyola Admin
                        </span>
                    )}
                </div>

                <nav className="flex-1 mt-10 px-4 space-y-2">
                    <Link
                        href="/dashboard"
                        className="flex items-center p-4 text-white/70 hover:text-yellow-500 hover:bg-white/10 transition-all rounded-xl"
                    >
                        <span className="text-[10px] uppercase tracking-[0.3em] font-black">
                            Analytics
                        </span>
                    </Link>

                    <Link
                        href="/dashboard/products"
                        className="flex items-center p-4 text-white/70 hover:text-yellow-500 hover:bg-white/10 transition-all rounded-xl"
                    >
                        <span className="text-[10px] uppercase tracking-[0.3em] font-black">
                            Collections
                        </span>
                    </Link>

                    <Link
                        href="/dashboard/categories"
                        className="flex items-center p-4 text-white/70 hover:text-yellow-500 hover:bg-white/10 transition-all rounded-xl"
                    >
                        <span className="text-[10px] uppercase tracking-[0.3em] font-black">
                            Categories
                        </span>
                    </Link>
                </nav>

                <div className="p-6 border-t border-white/10">
                    <p className="text-[8px] text-white/40 uppercase tracking-widest text-center italic">
                        © 2026 Dyola Couture
                    </p>
                </div>
            </aside>

            {/* MAIN */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* HEADER */}
                <header className="h-24 bg-white border-b border-black/5 flex items-center justify-between px-10">
                    <h2 className="text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500 italic">
                        Management Workspace
                    </h2>

                    {/* PROFILE */}
                    <div className="flex items-center gap-6 relative">
                        <div
                            className="flex items-center gap-4 cursor-pointer group"
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                        >
                            <div className="text-right">
                                <p className="text-[10px] font-bold uppercase tracking-widest group-hover:text-yellow-600 transition">
                                    {auth.user.name}
                                </p>

                                <p className="text-[8px] text-yellow-600 uppercase font-semibold tracking-wide">
                                    Administrator
                                </p>
                            </div>

                            <div className="w-10 h-10 bg-neutral-100 rounded-full border border-black/10 flex items-center justify-center text-[10px] font-black group-hover:shadow-md group-hover:shadow-yellow-500/30 transition">
                                {auth.user.name.charAt(0)}
                            </div>
                        </div>

                        {/* DROPDOWN */}
                        {isProfileOpen && (
                            <div className="absolute right-0 top-14 w-40 bg-white border border-black/5 shadow-xl rounded-xl overflow-hidden">
                                <button
                                    onClick={logout}
                                    className="w-full text-left px-4 py-3 text-[11px] uppercase tracking-wider hover:bg-neutral-100 hover:text-red-600 transition text-red-500"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                {/* CONTENT */}
                <main className="flex-1 overflow-y-auto p-10 bg-[#F4F4F4]">
                    <div className="max-w-6xl mx-auto">{children}</div>
                </main>
            </div>
        </div>
    );
}
