// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

export default defineConfig({
  // Address of the published copy, used only for the link preview image: SITE_URL=https://… npm run build
  site: process.env.SITE_URL || undefined,
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
