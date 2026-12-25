import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { getWorks } from "@/lib/content";
import { toBlockText } from "@/lib/letters";
import { rooms } from "@/lib/options";
import { shareImage } from "@/lib/share-image";

export { contentType, size } from "@/lib/share-image";
export const alt = "A work by Ace, beside its title in sliced block letters.";
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getWorks()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = (await getWorks()).find((w) => w.slug === slug);
  if (!work) notFound();
  const { src } = work.image;
  // Built-in pictures sit in public/works under the work's address; Ace's own come from the CMS.
  const picture = src.startsWith("https://")
    ? Buffer.from(await (await fetch(src)).arrayBuffer())
    : await readFile(join(process.cwd(), "public/works", `${slug}.jpg`));
  const room = rooms[work.room];
  return shareImage({ title: toBlockText(work.title) || "ACE", paper: room["--bg"], ink: work.room === "black" ? "#FFE600" : room["--fg"], picture });
}
