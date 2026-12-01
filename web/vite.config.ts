import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import path from "node:path";

// Libraries load at runtime from jsDelivr (an approved artifact CDN), pinned to exact versions.
// Only our own code and shadcn's component source are bundled, so everything published can be read.
// cmdk and embla-carousel-react are bundled on purpose: their CDN builds pin a different React,
// which would load React twice. scripts/verify-cdn.mjs checks the whole CDN graph uses one React.
const CDN = "https://cdn.jsdelivr.net/npm/";
const ver = (p: string) => JSON.parse(readFileSync(path.resolve(__dirname, "node_modules", p, "package.json"), "utf8")).version;
const fixed: Record<string, string> = {
  react: `react@${ver("react")}/+esm`,
  "react/jsx-runtime": `react@${ver("react")}/jsx-runtime/+esm`,
  "react-dom": `react-dom@${ver("react-dom")}/+esm`,
  "react-dom/client": `react-dom@${ver("react-dom")}/client/+esm`,
  "radix-ui": `radix-ui@${ver("radix-ui")}/+esm`,
  "class-variance-authority": `class-variance-authority@${ver("class-variance-authority")}/+esm`,
  clsx: `clsx@${ver("clsx")}/+esm`,
  "tailwind-merge": `tailwind-merge@${ver("tailwind-merge")}/+esm`,
  "embla-carousel": `embla-carousel@${ver("embla-carousel")}/+esm`,
};
export const cdnUrls = fixed;

function cdnExternals(): Plugin {
  return {
    name: "cdn-externals",
    enforce: "pre",
    resolveId(id, importer) {
      if (fixed[id]) return { id: CDN + fixed[id], external: true };
      // Radix packages imported by cmdk: use the version installed next to cmdk.
      const m = /^(@radix-ui\/[a-z-]+)$/.exec(id);
      if (m) {
        const base = importer && importer.includes("node_modules") ? importer.slice(0, importer.lastIndexOf("node_modules") + 12) : path.resolve(__dirname, "node_modules");
        let v: string;
        try { v = JSON.parse(readFileSync(path.join(base, m[1], "package.json"), "utf8")).version; } catch { v = ver(m[1]); }
        return { id: `${CDN}${m[1]}@${v}/+esm`, external: true };
      }
      return null;
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [cdnExternals(), react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: {
    outDir: "dist",
    assetsDir: "app", // keeps clear of the case file's own assets/ folder of scans
    emptyOutDir: true,
    minify: false, // readable output: every line we publish can be checked
    target: "es2022",
    modulePreload: false,
  },
});
