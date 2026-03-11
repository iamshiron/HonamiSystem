import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        preact(),
        tailwindcss(),
    ],
    build: {
        lib: {
            entry: "src/index.tsx",
            name: "HonamiWeatherPlugin",
            formats: ["iife"],
            fileName: () => "frontend.js",
        },
        outDir: "dist",
        minify: false,
        rollupOptions: {
            output: {
                inlineDynamicImports: true,
                assetFileNames: "frontend.[ext]",
            },
        },
    },
    define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
    },
});
