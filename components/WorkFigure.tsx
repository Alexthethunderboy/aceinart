import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/lib/works";

type Props = { work: Work; sizes: string; className?: string; style?: React.CSSProperties };

/** A work, whole, with its label underneath. */
export function WorkFigure({ work, sizes, className, style }: Props) {
  return (
    <Link href={`/work/${work.slug}`} className={`group block ${className ?? ""}`} style={style}>
      <ViewTransition name={`work-${work.slug}`}>
        <Image src={work.image} alt={work.alt} sizes={sizes} quality={90} placeholder="blur" className="h-auto w-full" />
      </ViewTransition>
      <span className="mt-3 block text-lg font-bold leading-tight underline-offset-4 group-hover:underline">{work.title}</span>
      <span className="block text-base leading-snug">{work.medium}</span>
    </Link>
  );
}
