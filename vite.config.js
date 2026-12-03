import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function preloadHeroAssets() {
  return {
    name: "preload-hero-assets",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const base = "/";
        const tags = [];

        for (const fileName of Object.keys(ctx.bundle)) {
          if (/assets\/desktop-hero1-[^/]+\.webp$/.test(fileName)) {
            tags.push({
              tag: "link",
              attrs: {
                rel: "preload",
                as: "image",
                type: "image/webp",
                href: `${base}${fileName}`,
                media: "(min-width: 768px)",
                fetchpriority: "high",
              },
              injectTo: "head",
            });
          } else if (/assets\/mobile-hero1-[^/]+\.webp$/.test(fileName)) {
            tags.push({
              tag: "link",
              attrs: {
                rel: "preload",
                as: "image",
                type: "image/webp",
                href: `${base}${fileName}`,
                media: "(max-width: 767px)",
                fetchpriority: "high",
              },
              injectTo: "head",
            });
          }
        }

        return { html, tags };
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadHeroAssets()],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("node_modules/react/") ||
              id.includes("node_modules/react-dom/") ||
              id.includes("node_modules/scheduler/")
            ) {
              return "react-vendor";
            }
            if (id.includes("node_modules/framer-motion/") || id.includes("node_modules/motion-")) {
              return "motion-vendor";
            }
          }
        },
      },
    },
  },
});
