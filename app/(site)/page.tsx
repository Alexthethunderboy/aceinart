import type { Metadata } from "next";
import Link from "next/link";
import { FaceMixer } from "@/components/FaceMixer";
import { BlockWord } from "@/components/Logo";
import { MapMark } from "@/components/MapMarks";
import { TakeMe } from "@/components/TakeMe";
import { WorkFigure } from "@/components/WorkFigure";
import { WorkMap } from "@/components/WorkMap";
import { getWorks, instagram, isBuiltIn } from "@/lib/content";
import { trailNames } from "@/lib/options";
import { siteUrl } from "@/lib/site";
import type { Work } from "@/lib/works";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who all these names belong to.
const about = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ace-in-art",
  url: siteUrl,
  about: { "@type": "Person", name: "Achilihu Chinedu Emmanuel", alternateName: ["Ace", "Smartace", "Cloudmanace", "Aceinart"], jobTitle: "Artist", url: `${siteUrl}/ace`, sameAs: [instagram.url] },
};

const isOnTrail = ({ series }: Work) => trailNames.some((name) => name === series);

export default async function Home() {
  const works = await getWorks();
  const onMap = works.filter(isOnTrail);
  // New works outside the four trails would otherwise only be in the list.
  const fresh = works.filter((work) => !isBuiltIn(work.slug) && !isOnTrail(work)).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      <section aria-label="Make a face" className="bg-acid">
        <FaceMixer titles={Object.fromEntries(works.map(({ slug, title }) => [slug, title]))} />
        <h1 className="bg-acid px-4 pb-6 pt-6 text-black md:px-8 md:pt-8">
          <span className="sr-only">Ace-in-art</span>
          <BlockWord text="ACEINART" className="w-full" />
        </h1>
        {onMap.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 px-4 pb-6 text-xl font-bold text-black md:px-8">
            <a href="#map" className="flex min-h-11 items-center underline underline-offset-4 hover:no-underline">The map starts here</a>
            <TakeMe slugs={onMap.map(({ slug }) => slug)} className="group flex min-h-11 items-center gap-3 underline underline-offset-4 hover:no-underline">
              <MapMark sign="whirl" className="whirl h-11 w-11" />
              Take me somewhere
            </TakeMe>
          </div>
        )}
      </section>

      <WorkMap works={onMap} />

      {fresh.length > 0 && (
        <section aria-labelledby="fresh-title" className="bg-white px-4 py-16 text-black md:px-8">
          <h2 id="fresh-title">
            <span className="sr-only">Just made</span>
            <BlockWord text="JUST MADE" className="h-12 w-auto md:h-20" />
          </h2>
          <ul className="mt-10 grid items-start gap-10 md:grid-cols-3">
            {fresh.map((work) => (
              <li key={work.slug}>
                <WorkFigure work={work} sizes="(min-width: 768px) 33vw, 100vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="ace-title" className="bg-acid px-4 py-16 text-black md:px-8 md:py-24">
        <div className="flex flex-wrap items-center justify-between gap-6 text-xl font-bold">
          <a href="#map" className="flex min-h-11 items-center gap-3 underline underline-offset-4 hover:no-underline">
            <MapMark sign="roof" className="h-11 w-11" />
            Back to the start of the map
          </a>
          <Link href="/work" className="flex min-h-14 items-center bg-black px-6 text-acid hover:bg-white hover:text-black">
            See everything as a list
          </Link>
        </div>
        <h2 id="ace-title" className="sr-only">Who made this</h2>
        <p className="mt-16 max-w-5xl text-3xl font-bold leading-snug tracking-[-0.02em] md:text-5xl md:leading-tight">
          Ace, also known as Smartace and Cloudmanace, is Achilihu Chinedu Emmanuel. He draws, edits
          photographs and builds letters that were never in the alphabet.
        </p>
        <Link href="/ace" className="mt-8 inline-flex min-h-11 items-center text-xl font-bold underline decoration-4 underline-offset-8 hover:no-underline">
          Meet Ace and borrow his letters
        </Link>
      </section>
    </>
  );
}
