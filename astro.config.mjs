// @ts-check
import { defineConfig } from "astro/config";

// GitHub Pages project sites need a base path; Cloudflare Pages serves from the root.
const base = process.env.BASE_PATH || "/";
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  output: "static",
  base,
  site,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  devToolbar: {
    enabled: false,
  },
});
