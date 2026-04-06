import "./bootstrap";
import "../css/app.css";

import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { Toaster } from "sonner";
import { setAuthToken } from "./utils/api";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

// Initialize auth token on app load
const initializeAuth = () => {
    // Check if token is already stored
    const token =
        localStorage.getItem("auth_token") ||
        sessionStorage.getItem("auth_token");
    if (token) {
        setAuthToken(token);
    }
};

// Initialize auth when DOM is ready
initializeAuth();

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx"),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        // Extract token from auth props if available
        if (props.initialPage?.props?.auth?.token) {
            setAuthToken(props.initialPage.props.auth.token);
        }

        root.render(
            <>
                <Toaster richColors />
                <App {...props} />
            </>,
        );
    },
    progress: {
        color: "#4B5563",
    },
});
