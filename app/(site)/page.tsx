import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ColourRoom } from "@/components/ColourRoom";
import { FaceMixer } from "@/components/FaceMixer";
import { BlockWord } from "@/components/Logo";
import { WorkFigure } from "@/components/WorkFigure";
import { WorkRow } from "@/components/WorkRow";
import { getWorks, isBuiltIn } from "@/lib/content";
import { toBlockText } from "@/lib/letters";
import { siteUrl } from "@/lib/site";

// The neon runs down the page at the angle of the van roof, each line with its own wobble.
const neon = [-560, -300, -90, 210, 420, 720].map((start, line) => {
  let d = "";
  for (let x = -40; x <= 1600; x += 10) {
    const wave = 15 * Math.sin(x / (26 + line * 3) + line * 2) + 9 * Math.sin(x / 61 + line);
    d += `${d ? "L" : "M"}${x} ${(start + x * 0.5 + wave).toFixed(1)}`;
  }
  return d;
});

// How the first notebook pages landed. Pages Ace adds later take the last spot's manners.
const landed = [
  { slug: "notebook-block-face", turn: -4, size: "w-[74vw] md:w-[34vw]" },
  { slug: "notebook-shaded-blocks", turn: 90, size: "w-[60vw] md:w-[24vw]" },
  { slug: "notebook-spiked-head", turn: 7, size: "w-[56vw] md:w-[20vw]" },
  { slug: "notebook-crowned-form", turn: 180, size: "w-[70vw] md:w-[30vw]" },
  { slug: "notebook-interlocking-letters", turn: -11, size: "w-[74vw] md:w-[32vw]" },
  { slug: "notebook-letters-and-circles", turn: -90, size: "w-[60vw] md:w-[24vw]" },
  { slug: "notebook-stacked-forms", turn: 5, size: "w-[60vw] md:w-[24vw]" },
];

const names = "ACE  SMARTACE  CLOUDMANACE  ACEINART  ACHILIHU CHINEDU EMMANUEL  ";
let spiral = "";
for (let a = 0; a <= 360 * 5; a += 12) {
  const r = 190 + a * 0.36;
  const t = (a * Math.PI) / 180;
  spiral += `${a ? "L" : "M"}${(900 + r * Math.cos(t)).toFixed(1)} ${(900 + r * Math.sin(t)).toFixed(1)}`;
}

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who all these names belong to.
const about = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ace-in-art",
  url: siteUrl,
  about: { "@type": "Person", name: "Achilihu Chinedu Emmanuel", alternateName: ["Ace", "Smartace", "Cloudmanace", "Aceinart"], jobTitle: "Artist", url: `${siteUrl}/ace` },
};

export default async function Home() {
  const works = await getWorks();
  const find = (slug: string) => works.find((work) => work.slug === slug);
  const neonVan = find("neon-van-portrait");
  const fourColour = find("four-colour-portrait");
  const blueWall = find("blue-wall-portrait");

  const added = works.filter(({ slug }) => !isBuiltIn(slug));
  const fresh = added.slice(0, 3);
  const pages = [
    ...added.slice(3).filter(({ series }) => series === "Notebook").map((work) => ({ ...landed[landed.length - 1], work })),
    ...landed.flatMap((spot) => {
      const work = find(spot.slug);
      return work ? { ...spot, work } : [];
    }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      <section aria-label="Make a face" className="bg-acid">
        <FaceMixer titles={Object.fromEntries(works.map(({ slug, title }) => [slug, title]))} />
        <h1 className="bg-acid px-4 pb-6 pt-6 text-black md:px-8 md:pt-8">
          <span className="sr-only">Ace-in-art</span>
          <BlockWord text="ACEINART" className="w-full" />
        </h1>
      </section>

      {fresh.length > 0 && (
        <section aria-labelledby="fresh-title" className="bg-white text-black">
          <h2 id="fresh-title" className="px-4 py-12 md:px-8 md:py-16">
            <span className="sr-only">Just made</span>
            <BlockWord text="JUST MADE" className="w-full" />
          </h2>
          <ul>
            {fresh.map((work, i) => (
              <li key={work.slug}>
                <WorkRow work={work} index={i} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {neonVan && (
        <section id="work" className="relative overflow-hidden bg-black px-4 py-24 text-white md:px-8 md:py-40">
          <svg viewBox="0 0 1560 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
            {neon.map((d) => (
              <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={d} pathLength={1} className="neon blur-[6px]" stroke="#FF2A1A" strokeWidth="18" />
                <path d={d} pathLength={1} className="neon" stroke="#FFB9B2" strokeWidth="5" />
              </g>
            ))}
          </svg>
          <h2 className="relative z-10 mb-16 md:absolute md:left-[-3vw] md:top-[30%] md:mb-0 md:w-[56vw] md:rotate-[26.5deg]">
            <span className="sr-only">{neonVan.title}</span>
            <BlockWord text={toBlockText(neonVan.title)} className="sign w-full" />
          </h2>
          <WorkFigure
            work={neonVan}
            sizes="(min-width: 768px) 38vw, 80vw"
            className="relative ml-auto w-[80vw] md:mr-[6vw] md:w-[40vw] [&>span]:w-fit [&>span]:bg-black [&>span]:px-2"
          />
        </section>
      )}

      {fourColour && (
        <ColourRoom
          picture={<Image src={fourColour.image} alt={fourColour.alt} sizes="100vw" quality={90} placeholder="blur" className="h-auto w-full" />}
        >
          <div className="flex flex-wrap items-end justify-between gap-6 px-4 pb-12 pt-8 md:px-8 md:pb-20">
            <h2 id="colour-title" className="w-full">
              <span className="sr-only">{fourColour.title}</span>
              <BlockWord text={toBlockText(fourColour.title)} className="w-full" />
            </h2>
            <p className="text-xl font-bold">Press a panel. The room follows.</p>
            <Link href={`/work/${fourColour.slug}`} className="flex min-h-11 items-center text-xl font-bold underline underline-offset-4 hover:no-underline">
              Look at the work
            </Link>
          </div>
        </ColourRoom>
      )}

      {pages.length > 0 && (
        <section id="notebook" aria-labelledby="notebook-title" className="ruled overflow-hidden pt-20 text-pen md:pt-28">
          <h2 id="notebook-title" className="px-4 md:px-8">
            <span className="sr-only">Notebook</span>
            <BlockWord text="NOTEBOOK" className="w-full" />
          </h2>
          <ul tabIndex={0} aria-label="Notebook pages, scroll sideways" className="mt-6 flex items-center gap-[24vw] overflow-x-auto px-[8vw] py-[16vw] focus-visible:-outline-offset-8 md:gap-[9vw] md:py-[7vw]">
            {pages.map(({ work, turn, size }) => (
              <li key={work.slug} className={`shrink-0 ${size}`}>
                <WorkFigure work={work} sizes="(min-width: 768px) 34vw, 74vw" className="page" style={{ "--turn": `${turn}deg` } as React.CSSProperties} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="ace" aria-labelledby="ace-title" className="relative overflow-hidden bg-violet px-4 py-20 text-black md:px-8 md:py-32">
        {blueWall && (
        <div className="relative mx-auto w-[62vw] md:w-[27vw]">
          {/* Every name starts at the missing face. */}
          <svg viewBox="0 0 1800 1800" aria-hidden="true" className="names pointer-events-none absolute left-1/2 top-[36%] w-[230vw] max-w-none md:w-[125vw]">
            <path id="names" d={spiral} fill="none" />
            <text fontSize="62" fontWeight="800" className="whitespace-pre">
              <textPath href="#names">{names.repeat(10)}</textPath>
            </text>
          </svg>
          <WorkFigure work={blueWall} sizes="(min-width: 768px) 27vw, 62vw" className="relative [&>span]:bg-violet" />
        </div>
        )}
        <div className="relative mt-20 max-w-5xl bg-black p-6 text-white md:mt-28 md:p-12">
          <h2 id="ace-title" className="sr-only">Who made this</h2>
          <p className="text-2xl font-medium leading-snug md:text-4xl md:leading-snug">
            Ace, also known as Smartace and Cloudmanace, is Achilihu Chinedu Emmanuel. He draws,
            paints, edits photographs and builds letters that were never in the alphabet.
          </p>
          <p className="mt-6 text-lg">Client work, video editing and social media happen under one more name: Unl.imitedart.</p>
          <Link href="/ace" className="mt-6 inline-flex min-h-11 items-center text-xl font-bold text-violet underline underline-offset-8 hover:no-underline">
            Meet Ace and borrow his letters
          </Link>
        </div>
      </section>
    </>
  );
}
