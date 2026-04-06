import { Link, usePage } from "@inertiajs/react";
import { ShoppingCart, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function BaseLayout({ children, hideFooter = false, csrf }) {
    const { auth } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="text-xl font-bold text-neutral-900"
                        >
                            FreyaShop
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-8">
                            <Link
                                href="/"
                                className="text-neutral-700 hover:text-neutral-900"
                            >
                                Shop
                            </Link>
                            <Link
                                href="/cart"
                                className="text-neutral-700 hover:text-neutral-900"
                            >
                                Cart
                            </Link>
                            {auth?.user ? (
                                <>
                                    <Link
                                        href="/orders"
                                        className="text-neutral-700 hover:text-neutral-900"
                                    >
                                        Orders
                                    </Link>
                                    
                                </>
                            ) : null}
                        </nav>

                        {/* Right Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            <Link
                                href="/cart"
                                className="relative p-2 text-neutral-700 hover:text-neutral-900"
                            >
                                <ShoppingCart size={20} />
                            </Link>
                            {auth?.user ? (
                                <form
                                    method="post"
                                    action="/logout"
                                    className="inline"
                                >
                                    <input
                                        type="hidden"
                                        name="_token"
                                        value={
                                            csrf ||
                                            (window &&
                                                window.Laravel &&
                                                window.Laravel.csrfToken) ||
                                            document.querySelector(
                                                "meta[name=csrf-token]",
                                            )?.content ||
                                            ""
                                        }
                                    />
                                    <button
                                        type="submit"
                                        className="text-neutral-700 hover:text-neutral-900"
                                    >
                                        <LogOut size={20} />
                                    </button>
                                </form>
                            ) : (
                                <Link
                                    href="/login"
                                    className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                                >
                                    Login
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2"
                        >
                            {mobileMenuOpen ? (
                                <X size={24} />
                            ) : (
                                <Menu size={24} />
                            )}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && (
                        <nav className="md:hidden pb-4 space-y-2">
                            <Link
                                href="/"
                                className="block px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded"
                            >
                                Shop
                            </Link>
                            <Link
                                href="/cart"
                                className="block px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded"
                            >
                                Cart
                            </Link>
                            {auth?.user ? (
                                <>
                                    <Link
                                        href="/orders"
                                        className="block px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded"
                                    >
                                        Orders
                                    </Link>
                                    <Link
                                        href="/profile"
                                        className="block px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded"
                                    >
                                        Profile
                                    </Link>
                                    <form
                                        method="post"
                                        action="/logout"
                                        className="block"
                                    >
                                        <input
                                            type="hidden"
                                            name="_token"
                                            value={
                                                csrf ||
                                                (window &&
                                                    window.Laravel &&
                                                    window.Laravel.csrfToken) ||
                                                document.querySelector(
                                                    "meta[name=csrf-token]",
                                                )?.content ||
                                                ""
                                            }
                                        />
                                        <button
                                            type="submit"
                                            className="w-full text-left px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded"
                                        >
                                            Logout
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    className="block px-4 py-2 text-neutral-700 hover:bg-neutral-100 rounded"
                                >
                                    Login
                                </Link>
                            )}
                        </nav>
                    )}
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 w-full">{children}</main>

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
