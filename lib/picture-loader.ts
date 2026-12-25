/**
 * Picks the right size of a picture without Vercel's image service, whose free allowance
 * runs out and takes every picture down with it. Built-in pictures come from public/sized,
 * made by scripts/size-pictures.mjs. Pictures Ace uploads are resized by Sanity.
 */
export default function pictureLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://cdn.sanity.io/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    return url.href;
  }
  // "/_next/static/media/neon-van-portrait.3r9q3adx.jpg" and "/faces/red-1.jpg" both keep their name first.
  const [name] = src.slice(src.lastIndexOf("/") + 1).split(".");
  return `/sized/${name}-${width}.webp`;
}
