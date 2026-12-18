// Images uploaded from the CMS land in src/assets/uploads.
// The CMS stores a path like "/src/assets/uploads/site-photo.jpg"; this looks it up
// so Astro can resize it and convert it to AVIF/WebP at build time.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/uploads/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true },
);

export function findImage(path?: string): ImageMetadata | undefined {
  if (!path) return undefined;
  const name = path.split('/').pop();
  return files[`/src/assets/uploads/${name}`]?.default;
}

// Small helpers shared by several components.
export const telLink = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;
export const waLink = (n: string, msg = '') =>
  `https://wa.me/${n.replace(/\D/g, '')}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
