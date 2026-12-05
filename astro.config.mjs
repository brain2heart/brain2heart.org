import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

const allowedHosts = (process.env.ASTRO_ALLOWED_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

// The Keystatic admin needs on-demand routes. It runs with `npm run cms`
// (astro dev) so the public site can stay a pure static build on GitHub Pages.
const withAdmin = process.env.NODE_ENV !== "production";

export default defineConfig({
  site: "https://brain2heart.org",
  output: "static",
  // Keystatic's admin links do not add a trailing slash. "always" makes every
  // page editor link 404, so keep this permissive.
  trailingSlash: "ignore",
  integrations: [mdx(), ...(withAdmin ? [react(), keystatic()] : [])],
  vite: allowedHosts.length ? { server: { allowedHosts } } : {},
});
