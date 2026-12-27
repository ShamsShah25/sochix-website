import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({ root: import.meta.dirname, base: "./", publicDir: false, resolve: { alias: { "@": path.resolve(import.meta.dirname, "../../src") } }, build: { outDir: "/tmp/sochix-art", emptyOutDir: true } });
