import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	build: {
		outDir: "dist",
		sourcemap: true,
	},
	css: {
		preprocessorOptions: {
			scss: {
				// SCSS options can be configured here
				// Variables can be imported explicitly in your SCSS files
			},
		},
	},
});
