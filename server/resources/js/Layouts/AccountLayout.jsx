import { Link, usePage, router } from "@inertiajs/react";
import { LogOut, MapPin, Truck, User } from "lucide-react";
import { useState } from "react";

export default function AccountLayout({ children, hideFooter = false }) {
    const { auth, ziggy } = usePage().props;
    const [activeMenu, setActiveMenu] = useState("orders");

    const menuItems = [
        { key: "orders", label: "My Orders", icon: Truck, href: "/orders" },
        {
            key: "addresses",
            label: "My Addresses",
            icon: MapPin,
            href: "/profile",
        },
        { key: "profile", label: "My Account", icon: User, href: "/profile" },
    ];

    const handleLogout = () => {
        router.post("/logout");
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link
                            href="/"
                            className="text-xl font-bold text-neutral-900"
                        >
                            FreyaShop
                        </Link>
                        <div className="flex items-center gap-4">
                            <Link
                                href="/cart"
                                className="text-neutral-700 hover:text-neutral-900"
                            >
                                Cart
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-neutral-700 hover:text-neutral-900 flex items-center gap-2"
                            >
                                <LogOut size={20} />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex">
                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-4 gap-6 px-4 py-8">
                    {/* Sidebar */}
                    <aside className="md:col-span-1">
                        <nav className="space-y-2">
                            {menuItems.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                    <Link
                                        key={item.key}
                                        href={item.href}
                                        className={`px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${
                                            activeMenu === item.key
                                                ? "bg-yellow-600 text-white"
                                                : "text-neutral-700 hover:bg-neutral-100"
                                        }`}
                                        onClick={() => setActiveMenu(item.key)}
                                    >
                                        <IconComponent size={18} />
                                        <span className="font-medium">
                                            {item.label}
                                        </span>
                                    </Link>
                                );
                            })}
                            <button
                                onClick={handleLogout}
                                className="w-full px-4 py-3 rounded-lg flex items-center gap-3 text-neutral-700 hover:bg-neutral-100 transition-all"
                            >
                                <LogOut size={18} />
                                <span className="font-medium">Logout</span>
                            </button>
                        </nav>
                    </aside>

                    {/* Content */}
                    <div className="md:col-span-3">{children}</div>
                </div>
            </main>

            {/* Footer */}
            {!hideFooter && (
                <footer className="bg-neutral-900 text-white mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h3 className="font-bold text-lg mb-4">
                                    FreyaShop
                                </h3>
                                <p className="text-neutral-400">
                                    Your favorite luxury fashion destination
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold mb-4">Quick Links</h4>
                                <ul className="space-y-2 text-neutral-400">
                                    <li>
                                        <Link
                                            href="/"
                                            className="hover:text-white"
                                        >
                                            Shop
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/cart"
                                            className="hover:text-white"
                                        >
                                            Cart
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/orders"
                                            className="hover:text-white"
                                        >
                                            Orders
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold mb-4">Support</h4>
                                <ul className="space-y-2 text-neutral-400">
                                    <li>
                                        <a
                                            href="#"
                                            className="hover:text-white"
                                        >
                                            Contact Us
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="hover:text-white"
                                        >
                                            FAQ
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="hover:text-white"
                                        >
                                            Privacy Policy
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-400">
                            <p>&copy; 2026 FreyaShop. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            )}
        </div>
    );
}
