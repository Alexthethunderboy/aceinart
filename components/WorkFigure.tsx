import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { castle } from "@/lib/castle";
import { describe, type Work } from "@/lib/works";

type Props = {
  work: Work;
  sizes: string;
  /** Draws a castle edge outside the picture, for a work this wide on the map. */
  edge?: { width: number; seed: number };
  className?: string;
};

/** A work, whole, with its label underneath. The browser crosses off the ones already visited. */
export function WorkFigure({ work, sizes, edge, className }: Props) {
  const height = edge && (edge.width * work.image.height) / work.image.width;
  const line = describe(work);
  return (
    <Link href={`/work/${work.slug}`} className={`work group block ${edge ? "focus-visible:outline-offset-[18px]" : ""} ${className ?? ""}`}>
      <span className="relative block">
        {edge && height && (
          <svg viewBox={`0 0 ${edge.width} ${height}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
            <path d={castle(edge.width, height, edge.seed)} className="castle" />
          </svg>
        )}
        <ViewTransition name={`work-${work.slug}`}>
          <Image src={work.image} alt={work.alt} sizes={sizes} quality={90} placeholder="blur" className="relative h-auto w-full" />
        </ViewTransition>
      </span>
      <span className={`block w-fit bg-white text-black ${edge ? "-ml-2 mt-[9%] py-0.5 pl-2 pr-6 lg:w-max lg:max-w-[130%]" : "mt-3 pr-6"}`}>
        <span className="text-lg font-bold leading-tight underline-offset-4 group-hover:underline">
          {work.title}
          <svg viewBox="0 0 64 64" aria-hidden="true" className="been -mr-[1.15em] ml-[0.35em] inline-block h-[0.8em] w-[0.8em]">
            <path d="M12 12 52 52M52 12 12 52" fill="none" strokeWidth="11" />
          </svg>
        </span>
        {line && <span className="block text-base leading-snug">{line}</span>}
      </span>
    </Link>
  );
}
