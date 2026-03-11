import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

const PORT = parseInt(process.env.PORT ?? "1910", 10) ?? 1910;
const API_URL = process.env.API_URL ?? "http://api:1920";

const config = defineConfig({
	plugins: [
		devtools(),
		tsconfigPaths({ projects: ["./tsconfig.json"] }),
		tailwindcss(),
		tanstackRouter({ target: "react", autoCodeSplitting: true }),
		viteReact(),
	],
	server: {
		host: "0.0.0.0",
		port: PORT,
		watch: {
			usePolling: true,
		},
		hmr: {
			host: "127.0.0.1",
			port: PORT,
		},
		proxy: {
			"/api": {
				target: API_URL,
				changeOrigin: true,
			},
		},
	},
});

export default config;
