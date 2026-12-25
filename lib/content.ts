import type { StaticImageData } from "next/image";
import { defineQuery } from "next-sanity";
import { rooms, seriesNames } from "@/lib/options";
import { client } from "@/lib/sanity/client";
import { works as builtIn, type Work } from "@/lib/works";

/** Seconds before a page checks the CMS again. */
const FRESH_FOR = 60;

/** A CMS outage must not take the site down: log it and carry on with what the code holds. */
async function read<T>(query: string, fallback: T): Promise<T> {
  try {
    return (await client.fetch<T | null>(query, {}, { next: { revalidate: FRESH_FOR } })) ?? fallback;
  } catch (error) {
    console.error("CMS unavailable, using built-in content.", error);
    return fallback;
  }
}

type WorkRecord = {
  slug: string;
  title: string | null;
  medium: string | null;
  series: string | null;
  room: string | null;
  year: string | null;
  size: string | null;
  note: string | null;
  availability: string | null;
  rights: string | null;
  onSite: boolean | null;
  alt: string | null;
  image: { url: string; width: number; height: number; lqip: string | null } | null;
};

const worksQuery = defineQuery(`*[_type == "artwork" && defined(slug.current)] | order(_createdAt desc) {
  "slug": slug.current, title, medium, series, room, year, size, note, availability, rights, onSite,
  "alt": image.alt,
  "image": image.asset->{
    url, "width": metadata.dimensions.width, "height": metadata.dimensions.height, "lqip": metadata.lqip
  }
}`);

const MAX_WIDTH = 3000;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function toImage({ url, width, height, lqip }: NonNullable<WorkRecord["image"]>): StaticImageData {
  const scale = Math.min(1, MAX_WIDTH / width);
  return {
    src: `${url}?w=${MAX_WIDTH}&fit=max&auto=format`,
    width: Math.round(width * scale),
    height: Math.round(height * scale),
    blurDataURL: lqip ?? BLANK,
  };
}

/** A CMS record laid over the built-in work with the same address, if there is one. */
function toWork(record: WorkRecord, base?: Work): Work | undefined {
  const title = record.title ?? base?.title;
  const medium = record.medium ?? base?.medium;
  const image = record.image ? toImage(record.image) : base?.image;
  if (!title || !medium || !image) return undefined;
  return {
    ...base,
    slug: record.slug,
    title,
    medium,
    image,
    alt: record.alt ?? base?.alt ?? title,
    series: seriesNames.find((name) => name === record.series) ?? base?.series ?? "Portraits",
    room: record.room && record.room in rooms ? (record.room as keyof typeof rooms) : (base?.room ?? "black"),
    year: record.year ?? base?.year,
    size: record.size ?? base?.size,
    note: record.note ?? base?.note,
    availability: record.availability ?? undefined,
  };
}

/** Works Ace has added, newest first, then the built-in ones with his edits applied. */
export async function getWorks(): Promise<Work[]> {
  const records = await read<WorkRecord[]>(worksQuery, []);
  const bySlug = new Map(records.map((record) => [record.slug, record]));
  const added = records.filter(({ slug }) => !isBuiltIn(slug)).map((record) => ({ record, base: undefined }));
  const kept = builtIn.map((base) => ({ record: bySlug.get(base.slug), base }));

  return [...added, ...kept].flatMap(({ record, base }) => {
    if (!record) return base ?? [];
    if (record.onSite === false || record.rights === "unsure") return [];
    return toWork(record, base) ?? [];
  });
}

export function isBuiltIn(slug: string) {
  return builtIn.some((work) => work.slug === slug);
}

export type Show = {
  _id: string;
  title: string;
  place: string;
  starts: string;
  ends: string | null;
  link: string | null;
  note: string | null;
};

const showsQuery = defineQuery(`*[_type == "show" && defined(title) && defined(place) && defined(starts)] | order(starts desc) {
  _id, title, place, starts, ends, link, note
}`);

/** Shows still to come or open now, soonest first, and those that have closed, latest first. */
export async function getShows() {
  const shows = await read<Show[]>(showsQuery, []);
  const today = new Date().toISOString().slice(0, 10);
  const isOver = ({ starts, ends }: Show) => (ends ?? starts) < today;
  return { current: shows.filter((show) => !isOver(show)).toReversed(), past: shows.filter(isOver) };
}

export type Contact = { email: string | null; links: { label: string; url: string }[] | null };

const contactQuery = defineQuery(`*[_id == "contact"][0] {
  email, "links": links[defined(label) && string::startsWith(url, "https://")] { label, url }
}`);

export const instagram = { label: "Instagram", url: "https://www.instagram.com/ace__in__art/" };

/** How to reach Ace. His Instagram stands in until he adds links of his own. */
export async function getContact() {
  const { email, links } = await read<Contact>(contactQuery, { email: null, links: null });
  return { email, links: links?.length ? links : [instagram] };
}
