import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import keystatic from "@keystatic/astro";

const allowedHosts = (process.env.ASTRO_ALLOWED_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  site: "https://brain2heart.org",
  output: "static",
  // Keystatic's admin links do not add a trailing slash. "always" makes every
  // page editor link 404, so keep this permissive.
  trailingSlash: "ignore",
  // The site and the Keystatic admin are one deployment. Vercel runs the
  // on-demand admin/API routes; the public pages stay prerendered.
  adapter: vercel(),
  integrations: [
    mdx(),
    react(),
    keystatic(),
    sitemap({
      filter: (page) =>
        !page.includes("/keystatic") &&
        !page.includes("/api/") &&
        !page.endsWith("/404/") &&
        !page.endsWith("/404"),
    }),
  ],
  vite: allowedHosts.length ? { server: { allowedHosts } } : {},
});
