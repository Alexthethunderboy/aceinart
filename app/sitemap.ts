import type { MetadataRoute } from "next";
import { getWorks } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks();
  return ["", "/work", "/shows", "/ace", "/ask", ...works.map(({ slug }) => `/work/${slug}`)].map((path) => ({ url: siteUrl + path }));
}
