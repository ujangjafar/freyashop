import { Link } from "@inertiajs/react";

export default function PageTitle({
    title,
    btnLink,
    btnTitle,
    btnHandler,
    links = [],
}) {
    return (
        <div className="flex justify-between items-center mb-8">
            <div>
                {/* TITLE */}
                <h1 className="text-2xl font-semibold text-neutral-900 tracking-tight">
                    {title}
                </h1>

                {/* BREADCRUMB */}
                <div className="flex items-center gap-2 text-sm text-neutral-500 mt-1">
                    <Link
                        href={route("dashboard.index")}
                        className="hover:text-yellow-600 transition-colors"
                    >
                        Dashboard
                    </Link>

                    {links.map((link, index) => {
                        if (link.active) {
                            return (
                                <span
                                    key={index}
                                    className="text-neutral-900 font-medium"
                                >
                                    / {link.title}
                                </span>
                            );
                        }

                        return (
                            <Link
                                key={index}
                                href={link.url}
                                className="hover:text-yellow-600 transition-colors"
                            >
                                / {link.title}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* BUTTON LINK */}
            {btnLink && btnLink !== "#" && btnTitle && (
                <Link
                    href={btnLink}
                    className="px-4 py-2 text-xs font-semibold tracking-wide border border-yellow-600 text-yellow-600 rounded-lg hover:bg-yellow-600 hover:text-white transition-all duration-200"
                >
                    {btnTitle}
                </Link>
            )}

            {/* BUTTON ACTION */}
            {btnLink === "#" && btnTitle && btnHandler && (
                <button
                    onClick={btnHandler}
                    className="px-4 py-2 text-xs font-semibold tracking-wide border border-yellow-600 text-yellow-600 rounded-lg hover:bg-yellow-600 hover:text-white transition-all duration-200"
                >
                    {btnTitle}
                </button>
            )}
        </div>
    );
}
