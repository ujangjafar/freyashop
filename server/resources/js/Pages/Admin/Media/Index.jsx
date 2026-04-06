import PageTitle from "@/Components/atoms/PageTitle";
import DataTable from "@/Components/molecules/DataTable";
import MediaLibrary from "@/Components/molecules/MediaLibrary";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { router, useForm } from "@inertiajs/react";

export default function Index({ media }) {
    const { data: mediaData, ...pagination } = media;

    const handleDelete = (id) => {
        if (!confirm("Are you sure ?")) return;
        router.delete(route("dashboard.media.destroy", id));
    };

    const handleAddNewMedia = () => {
        document.getElementById("media-library-opener").click();
    };

    const { data, setData } = useForm({
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOwRConBYl2t6L8QMOAQqa5FDmPB_bg7EnGA&s",
    });

    const handleConfirmMedia = (selectedImage) => {
        setData("image", selectedImage?.url);
    };

    return (
        <DashboardLayout>
            <div className="text-white min-h-screen">
                <PageTitle
                    title="Media Library"
                    links={[
                        {
                            title: "Media",
                            active: true,
                            url: "/dashboard/media",
                        },
                    ]}
                    btnLink="#"
                    btnTitle={"Add New Media"}
                    btnHandler={handleAddNewMedia}
                />

                {/* Container Utama: Charcoal Gallery Style */}
                <div className="mt-8 bg-[#121212] border border-white/[0.05] rounded-3xl shadow-2xl overflow-hidden">
                    <div className="p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-[0.4em] border-l-4 border-[#D4AF37] pl-4">
                                Digital Assets Vault
                            </h2>
                        </div>

                        <div className="custom-luxury-table">
                            <DataTable
                                dataSource={mediaData}
                                columns={[
                                    {
                                        title: "NO",
                                        dataIndex: "no",
                                        render: (_, index) => (
                                            <span className="opacity-30 font-mono text-xs">
                                                {pagination.from + index}
                                            </span>
                                        ),
                                    },
                                    {
                                        title: "PREVIEW",
                                        dataIndex: "url",
                                        render: (value) => (
                                            <div className="relative group p-1 bg-[#1e1e1e] border border-white/5 rounded-xl inline-block shadow-inner overflow-hidden">
                                                <img
                                                    src={value}
                                                    className="w-24 h-24 object-cover rounded-lg group-hover:scale-110 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-[10px] text-white font-bold tracking-tighter uppercase">
                                                        View
                                                    </span>
                                                </div>
                                            </div>
                                        ),
                                    },
                                    {
                                        title: "FILE INFO",
                                        dataIndex: "filename",
                                        render: (text, _, record) => (
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-white/80 truncate max-w-[200px]">
                                                    {text}
                                                </span>
                                                <span className="text-[9px] text-[#D4AF37]/50 uppercase tracking-widest">
                                                    {record.type}
                                                </span>
                                            </div>
                                        ),
                                    },
                                    {
                                        title: "CONTROL",
                                        dataIndex: "id",
                                        render: (value) => (
                                            <div className="flex items-center gap-4">
                                                {/* PERBAIKAN: Tombol Delete yang lebih 'terlihat' */}
                                                <button
                                                    onClick={() =>
                                                        handleDelete(value)
                                                    }
                                                    className="px-4 py-2 border border-red-500/30 bg-red-500/5 rounded-lg text-red-500/60 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500 text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-sm"
                                                >
                                                    Delete Asset
                                                </button>
                                            </div>
                                        ),
                                    },
                                ]}
                                pagination={pagination}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <MediaLibrary onConfirm={handleConfirmMedia} />

            <style jsx>{`
                :global(.custom-luxury-table table) {
                    background: transparent !important;
                    border-collapse: separate !important;
                    border-spacing: 0 12px !important;
                }
                :global(.custom-luxury-table thead th) {
                    color: #d4af37 !important;
                    font-size: 10px !important;
                    letter-spacing: 0.2em !important;
                    border: none !important;
                    padding-bottom: 20px !important;
                    opacity: 0.6;
                }
                :global(.custom-luxury-table tbody tr) {
                    background-color: #1a1a1a !important;
                    transition: all 0.3s ease !important;
                }
                :global(.custom-luxury-table tbody tr:hover) {
                    background-color: #222 !important;
                    box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.8);
                }
                :global(.custom-luxury-table td) {
                    border: none !important;
                    padding: 12px 20px !important;
                }
                :global(.custom-luxury-table td:first-child) {
                    border-radius: 20px 0 0 20px !important;
                }
                :global(.custom-luxury-table td:last-child) {
                    border-radius: 0 20px 20px 0 !important;
                }
            `}</style>
        </DashboardLayout>
    );
}
