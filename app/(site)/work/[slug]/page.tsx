import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CloseLook } from "@/components/CloseLook";
import { getWorks } from "@/lib/content";
import { rooms } from "@/lib/options";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getWorks()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = (await getWorks()).find((w) => w.slug === slug);
  return work ? { title: work.title, description: work.alt, alternates: { canonical: `/work/${slug}` } } : {};
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const works = await getWorks();
  const index = works.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();

  const work = works[index];
  const next = works[(index + 1) % works.length];
  const wide = work.image.width > work.image.height;
  const facts = [
    ["Artist", "Ace (Achilihu Chinedu Emmanuel)"],
    ["Medium", work.medium],
    ["Year", work.year],
    ["Size", work.size],
    ["Status", work.availability],
  ].filter(([, value]) => value);

  return (
    <article>
      {/* Wide works span the page. Tall ones run down the right edge while the words stay put. */}
      <div
        className={`room flex flex-col ${wide ? "" : "md:flex-row-reverse"} ${work.room === "paper" ? "ruled" : ""}`}
        style={rooms[work.room] as React.CSSProperties}
      >
        <div className={`relative pt-20 md:pt-0 ${wide ? "" : "md:w-[54%]"}`}>
          <CloseLook work={work}>
            <ViewTransition name={`work-${work.slug}`}>
              <Image
                src={work.image}
                alt={work.alt}
                sizes={wide ? "100vw" : "(min-width: 768px) 54vw, 100vw"}
                quality={90}
                preload
                placeholder="blur"
                className="h-auto w-full"
              />
            </ViewTransition>
          </CloseLook>
        </div>

        <div className={`flex-1 px-4 pb-16 pt-8 md:px-8 ${wide ? "" : "md:pt-0"}`}>
          <div className={wide ? "grid gap-x-[6vw] md:grid-cols-2 md:items-end" : "md:sticky md:top-0 md:flex md:min-h-svh md:flex-col md:justify-end md:pb-8 md:pt-32"}>
            <h1 className={`break-words font-extrabold leading-[0.86] tracking-[-0.045em] ${wide ? "text-6xl md:text-[10vw]" : "text-6xl md:text-[7.6vw]"}`}>
              {work.title}
            </h1>
            <div>
              {work.note && <p className="mt-8 max-w-prose whitespace-pre-line break-words text-xl">{work.note}</p>}
              <dl className="mt-8 border-b-4 border-current">
                {facts.map(([term, value]) => (
                  <div key={term} className="grid grid-cols-[6rem_1fr] border-t-4 border-current py-3">
                    <dt className="font-bold">{term}</dt>
                    <dd className="min-w-0 break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={`/ask?about=${work.slug}`}
                className="mt-6 inline-flex min-h-11 items-center text-xl font-bold underline decoration-4 underline-offset-8 hover:no-underline"
              >
                Ask about this one
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* The next work, seen through a slit. */}
      <Link
        href={`/work/${next.slug}`}
        className="room group block focus-visible:-outline-offset-8"
        style={rooms[next.room] as React.CSSProperties}
      >
        <ViewTransition name={`work-${next.slug}`}>
          <Image src={next.image} alt="" sizes="100vw" quality={90} placeholder="blur" className="slit h-[42svh] w-full object-cover md:h-[58svh]" />
        </ViewTransition>
        <span className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 px-4 py-6 md:px-8">
          <span className="text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] underline-offset-8 group-hover:underline md:text-[7vw]">
            {next.title}
          </span>
          <span className="text-xl font-bold">Next work</span>
        </span>
      </Link>
    </article>
  );
}
