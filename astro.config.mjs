// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://smart-ace-designs.github.io",
  base: "/astro-3-column-preview-card-component",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "astro/virtual-modules/transitions-router.js",
        "astro/virtual-modules/transitions-types.js",
        "astro/virtual-modules/transitions-events.js",
        "astro/virtual-modules/transitions-swap-functions.js",
      ],
    },
  },
  fonts: [
    {
      name: "Big Shoulders",
      provider: fontProviders.google(),
      cssVariable: "--font-big-shoulders",
      weights: [700],
      styles: ["normal"],
    },
    {
      name: "Lexend Deca",
      provider: fontProviders.google(),
      cssVariable: "--font-lexend-deca",
      weights: [400],
      styles: ["normal"],
    },
  ],
});
