import DashboardLayout from "@/Layouts/DashboardLayout";
import { Head, Link } from "@inertiajs/react";

export default function Dashboard({
    total_revenue,
    total_orders,
    new_customers,
}) {
    return (
        <DashboardLayout>
            <Head title="Admin Overview" />

            <div className="p-8 max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="mb-10">
                    <h1 className="text-3xl font-light text-neutral-900 tracking-tight italic">
                        Dashboard Kontrol
                    </h1>

                    <p className="text-neutral-600 mt-2 max-w-xl text-sm leading-relaxed">
                        Pantau performa penjualan harian, status stok, dan
                        aktivitas pelanggan terbaru Anda di sini secara
                        real-time.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    

                    {/* Orders */}
                    <div className="p-8 bg-[#1a1a1a] rounded-2xl border border-white/[0.05] hover:border-white/[0.15] transition-all group">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="p-2 bg-white/[0.07] rounded-lg group-hover:bg-white/[0.12]">
                                🛍️
                            </span>

                            <p className="text-neutral-400 text-[10px] uppercase tracking-[0.2em]">
                                Total Pesanan
                            </p>
                        </div>

                        <p className="text-3xl font-medium text-white tracking-tight">
                            {total_orders || "0"}
                            <span className="text-sm font-light text-neutral-400 italic ml-1">
                                Items
                            </span>
                        </p>

                        <p className="text-[10px] text-neutral-400 mt-2 italic">
                            Jumlah transaksi sukses yang tercatat
                        </p>
                    </div>

                    {/* Customers */}
                    <div className="p-8 bg-[#1a1a1a] rounded-2xl border border-white/[0.05] hover:border-white/[0.15] transition-all group">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="p-2 bg-white/[0.07] rounded-lg group-hover:bg-white/[0.12]">
                                👤
                            </span>

                            <p className="text-neutral-400 text-[10px] uppercase tracking-[0.2em]">
                                Pelanggan Baru
                            </p>
                        </div>

                        <p className="text-3xl font-medium text-white tracking-tight">
                            {new_customers || "0"}
                        </p>

                        <p className="text-[10px] text-neutral-400 mt-2">
                            User unik yang mendaftar bulan ini
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-4 px-2">
                    <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-[0.2em]">
                        Aksi Cepat
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    <Link
                        href="/dashboard/products/create"
                        className="p-5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.05] rounded-2xl text-center transition group"
                    >
                        <span className="block text-2xl mb-2 group-hover:scale-110 transition-transform">
                            ➕
                        </span>

                        <span className="text-xs font-medium text-neutral-900 tracking-wide">
                            Tambah Produk
                        </span>
                    </Link>

                    <Link
                        href="/dashboard/orders"
                        className="p-5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.05] rounded-2xl text-center transition group"
                    >
                        <span className="block text-2xl mb-2 group-hover:scale-110 transition-transform">
                            📦
                        </span>

                        <span className="text-xs font-medium text-neutral-900 tracking-wide">
                            Cek Pesanan
                        </span>
                    </Link>

                    <Link
                        href="/dashboard/users"
                        className="p-5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.05] rounded-2xl text-center transition group"
                    >
                        <span className="block text-2xl mb-2 group-hover:scale-110 transition-transform">
                            👥
                        </span>

                        <span className="text-xs font-medium text-neutral-900 tracking-wide">
                            Manajemen User
                        </span>
                    </Link>

                    <Link
                        href="/dashboard/media"
                        className="p-5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.05] rounded-2xl text-center transition group"
                    >
                        <span className="block text-2xl mb-2 group-hover:scale-110 transition-transform">
                            🖼️
                        </span>

                        <span className="text-xs font-medium text-neutral-900 tracking-wide">
                            Media Library
                        </span>
                    </Link>
                </div>
            </div>
        </DashboardLayout>
    );
}
