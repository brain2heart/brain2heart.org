import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

const allowedHosts = (process.env.ASTRO_ALLOWED_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  site: "https://brain2heart.org",
  output: "static",
  trailingSlash: "always",
  integrations: [mdx()],
  vite: allowedHosts.length ? { server: { allowedHosts } } : {},
});
