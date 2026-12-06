import type { ImageMetadata } from "astro";

// Keystatic manages the photos in public/assets/photos and content files
// reference them as /assets/photos/<name> (page images) or
// /assets/photos/<entry-slug>/<name> (collection entries, which is the layout
// Keystatic's image field expects). Importing them through Vite gives each one
// a content-hashed URL under /_astro (served with a one-year immutable cache)
// plus its real width and height for <Image>.
const imported = import.meta.glob<ImageMetadata>(
  "/public/assets/photos/**/*.{webp,png,jpg,jpeg,avif}",
  { eager: true, import: "default" },
);

const photos = new Map<string, ImageMetadata>(
  Object.entries(imported).map(([path, image]) => [
    path.replace(/^\/public/, ""),
    image,
  ]),
);

/** Resolve a content photo path to its imported, hashed Astro image. */
export function getPhoto(src: string | undefined): ImageMetadata | undefined {
  if (!src) return undefined;
  return photos.get(src);
}
