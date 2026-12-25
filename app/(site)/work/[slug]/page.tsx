import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ColourPanels } from "@/components/ColourPanels";
import { NeonLines } from "@/components/NeonLines";
import { WorkPicture } from "@/components/WorkPicture";
import { getWorks } from "@/lib/content";
import { rooms, trailNames } from "@/lib/options";
import { fullTitle } from "@/lib/works";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getWorks()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = (await getWorks()).find((w) => w.slug === slug);
  return work ? { title: fullTitle(work), description: work.alt, alternates: { canonical: `/work/${slug}` } } : {};
}

const textLink = "inline-flex min-h-11 items-center font-bold underline decoration-4 underline-offset-8 hover:no-underline";

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const works = await getWorks();
  const index = works.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();

  const work = works[index];
  const next = works[(index + 1) % works.length];
  const previous = works.at(index - 1)!;
  const wide = work.image.width > work.image.height;
  const long = work.title.length > 20;
  const isNeon = slug === "neon-van-portrait";
  const isFourColour = slug === "four-colour-portrait";
  const onTrail = trailNames.some((name) => name === work.series);
  const trail = works.filter(({ series }) => series === work.series);
  const facts = [
    ["Artist", "Ace (Achilihu Chinedu Emmanuel)"],
    ["Shows", work.subtitle],
    ["Medium", work.medium],
    ["Year", work.year],
    ["Posted", work.posted],
    ["Size", work.size],
    ["Status", work.availability],
    ["Trail", onTrail && `${work.series}, ${trail.indexOf(work) + 1} of ${trail.length}`],
  ].filter(([, value]) => value);

  return (
    <article>
      {/* Wide works span the page. Tall ones run down the right edge while the words stay put. */}
      <div
        className={`room relative flex flex-col transition-colors duration-300 ${wide ? "" : "md:flex-row-reverse"} ${work.room === "paper" ? "ruled" : ""}`}
        style={rooms[work.room] as React.CSSProperties}
      >
        {isNeon && <NeonLines />}
        <div className={`relative pt-20 md:pt-0 ${wide ? "" : "md:w-[54%]"}`}>
          <WorkPicture
            slug={slug}
            title={fullTitle(work)}
            versions={[{ label: work.version ?? "Main", image: work.image, alt: work.alt }, ...(work.others ?? [])]}
            sizes={wide ? "100vw" : "(min-width: 768px) 54vw, 100vw"}
          >
            {isFourColour && <ColourPanels />}
          </WorkPicture>
        </div>

        <div className={`relative flex-1 px-4 pb-16 pt-8 md:px-8 ${wide ? "" : "md:pt-0"}`}>
          <div className={wide ? "grid gap-x-[6vw] md:grid-cols-2 md:items-end" : "md:sticky md:top-0 md:flex md:min-h-svh md:flex-col md:justify-end md:pb-8 md:pt-32"}>
            <h1
              className={`break-words font-extrabold leading-[0.86] tracking-[-0.045em] ${long ? "text-5xl md:text-[4.6vw]" : `text-6xl ${wide ? "md:text-[10vw]" : "md:text-[7.6vw]"}`}`}
            >
              {work.title}
            </h1>
            <div className={isNeon ? "mt-6 bg-black p-4 md:p-6" : ""}>
              {isFourColour && <p className="mt-8 text-xl font-bold">Press a panel. The room follows.</p>}
              {work.note && <p className="mt-8 max-w-prose whitespace-pre-line break-words text-lg leading-snug">{work.note}</p>}
              <dl className="mt-8 border-b-4 border-current">
                {facts.map(([term, value]) => (
                  <div key={term as string} className="grid grid-cols-[6rem_1fr] border-t-4 border-current py-2">
                    <dt className="font-bold">{term}</dt>
                    <dd className="min-w-0 break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-4 flex flex-wrap gap-x-8">
                <li><Link href={`/ask?about=${slug}`} className={textLink}>Ask about this one</Link></li>
                <li><Link href={onTrail ? `/#${slug}` : "/work"} className={textLink}>{onTrail ? "Back to its place on the map" : "Back to the list"}</Link></li>
                <li><Link href={`/work/${previous.slug}`} className={textLink}>Previous: {fullTitle(previous)}</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* The next work, whole. */}
      <Link
        href={`/work/${next.slug}`}
        className="room group flex flex-col gap-6 px-4 py-10 focus-visible:-outline-offset-8 md:flex-row md:items-end md:gap-10 md:px-8"
        style={rooms[next.room] as React.CSSProperties}
      >
        <ViewTransition name={`work-${next.slug}`}>
          <Image src={next.image} alt="" sizes="(min-width: 768px) 45vw, 100vw" quality={90} placeholder="blur" className="h-auto max-h-[60svh] w-auto max-w-full self-start md:max-w-[45vw]" />
        </ViewTransition>
        <span className="min-w-0">
          <span className="block text-xl font-bold">Next work</span>
          <span className="mt-2 block break-words text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] underline-offset-8 group-hover:underline md:text-[5vw]">
            {next.title}
          </span>
          {next.subtitle && <span className="mt-3 block text-xl">{next.subtitle}</span>}
        </span>
      </Link>
    </article>
  );
}
