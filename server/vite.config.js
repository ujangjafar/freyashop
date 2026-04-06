import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
    plugins: [
        laravel({
            input: "resources/js/app.jsx",
            refresh: true,
        }),
        react(),
    ],
    resolve: {
        alias: {
            Components: path.resolve(__dirname, "resources/js/Components"),
            Layouts: path.resolve(__dirname, "resources/js/Layouts"),
            Pages: path.resolve(__dirname, "resources/js/Pages"),
            utils: path.resolve(__dirname, "resources/js/utils"),
            hooks: path.resolve(__dirname, "resources/js/hooks"),
            constants: path.resolve(__dirname, "resources/js/constants"),
        },
    },
});
