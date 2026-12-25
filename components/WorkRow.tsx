import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/options";
import type { Work } from "@/lib/works";

// Slits of uneven width, so no two neighbours line up.
const widths = ["md:w-[72%]", "md:w-[52%]", "md:w-[64%]", "md:w-[46%]"];

/** A work seen through a slit; scrolling draws the picture past it. */
export function WorkRow({ work, index }: { work: Work; index: number }) {
  return (
    <Link
      href={`/work/${work.slug}`}
      className={`room group flex flex-col focus-visible:-outline-offset-8 md:items-stretch ${index % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}
      style={rooms[work.room] as React.CSSProperties}
    >
      <ViewTransition name={`work-${work.slug}`}>
        <Image
          src={work.image}
          alt={work.alt}
          sizes="(min-width: 768px) 72vw, 100vw"
          quality={90}
          placeholder="blur"
          className={`slit h-[38svh] w-full object-cover md:h-[48svh] ${widths[index % widths.length]}`}
        />
      </ViewTransition>
      <span className="flex min-w-0 flex-1 flex-col justify-between gap-2 px-4 pb-8 pt-4 md:p-8">
        <span className="break-words text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] underline-offset-8 group-hover:underline md:text-[5vw]">
          {work.title}
        </span>
        <span>{work.medium}</span>
      </span>
    </Link>
  );
}
