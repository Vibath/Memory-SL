import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function optimizeHtmlPlugin() {
  return {
    name: "optimize-html-preload-and-csp",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const base = "/";
        const tags = [
          {
            tag: "meta",
            attrs: {
              "http-equiv": "Content-Security-Policy",
              content:
                "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; frame-src https://www.youtube-nocookie.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
            },
            injectTo: "head-prepend",
          },
        ];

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
          } else if (/assets\/outfit-latin-900-normal-[^/]+\.woff2$/.test(fileName)) {
            tags.push({
              tag: "link",
              attrs: {
                rel: "preload",
                as: "font",
                type: "font/woff2",
                href: `${base}${fileName}`,
                crossorigin: "",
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
  plugins: [react(), optimizeHtmlPlugin()],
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
