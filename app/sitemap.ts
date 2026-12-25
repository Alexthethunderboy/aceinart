import type { MetadataRoute } from "next";
import { getShows, getWorks } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [works, { current, past }] = await Promise.all([getWorks(), getShows()]);
  const shows = current.length + past.length ? ["/shows"] : [];
  return ["", "/work", ...shows, "/ace", "/ask", ...works.map(({ slug }) => `/work/${slug}`)].map((path) => ({ url: siteUrl + path }));
}
