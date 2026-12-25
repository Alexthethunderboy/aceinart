import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Flood } from "@/components/Flood";
import { BlockWord, Head } from "@/components/Logo";
import { WordMachine } from "@/components/WordMachine";
import { getWorks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ace",
  alternates: { canonical: "/ace" },
  description: "Ace, also known as Smartace and Cloudmanace, is the artist Achilihu Chinedu Emmanuel. Try his letters and his colours.",
};

const names = ["Ace", "Smartace", "Cloudmanace", "Aceinart", "Achilihu Chinedu Emmanuel"];

// Where each eye sits on the page (percent), how wide it is (vw) and how it leans.
const eyes = [
  [4, 6, 9, -8], [22, 3, 5, 4], [41, 9, 12, 2], [66, 4, 6, -5], [85, 8, 10, 9],
  [8, 34, 6, 12], [88, 38, 6, -12], [3, 62, 11, 5], [90, 66, 7, 3],
  [14, 88, 7, -4], [36, 91, 5, 8], [58, 87, 10, -7], [82, 90, 6, 6],
];

const statement = "text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] md:text-[5.6vw]";
const seeWork = "inline-flex min-h-11 items-center text-xl font-bold underline decoration-4 underline-offset-8 hover:no-underline";

export default async function AcePage() {
  const works = await getWorks();
  const find = (slug: string) => works.find((work) => work.slug === slug);
  const yellow = find("yellow-portrait");
  const blue = find("blue-wall-portrait");
  const face = find("notebook-block-face");
  const blocks = find("notebook-shaded-blocks");

  return (
    <>
      <section className="grid items-end gap-12 bg-violet px-4 pb-14 pt-28 text-black md:min-h-svh md:grid-cols-[auto_1fr] md:gap-[5vw] md:px-8 md:pb-10 md:pt-32">
        <h1>
          <span className="sr-only">Ace</span>
          <Head className="head-loose w-[86vw] md:h-[78svh] md:w-auto md:max-w-[52vw]" />
        </h1>
        <p className="text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-[3.1vw]">
          This is his name. A is the crown, C holds the eyes, E is the teeth. He draws, paints, edits
          photographs and builds letters.
        </p>
      </section>

      <section aria-labelledby="letters-title" className="bg-acid px-4 py-20 text-black md:px-8 md:py-28">
        <h2 id="letters-title" className={statement}>He cuts letters in half. Borrow them.</h2>
        <div className="mt-12">
          <WordMachine />
        </div>
        {blocks && <Link href={`/work/${blocks.slug}`} className={`${seeWork} mt-10`}>See the page they came from</Link>}
      </section>

      {yellow && (
        <section aria-label="Colour">
          <Flood
            picture={<Image src={yellow.image} alt={yellow.alt} sizes="(min-width: 768px) 50vw, 100vw" quality={90} placeholder="blur" className="h-auto w-full" />}
          >
            <h2 className={statement}>He floods a photograph until it belongs to one colour.</h2>
            <Link href={`/work/${yellow.slug}`} className={`${seeWork} w-fit`}>See his yellow</Link>
          </Flood>
        </section>
      )}

      {face && (
        <section aria-labelledby="eyes-title" className="ruled relative overflow-hidden px-4 py-[34vw] text-pen md:py-[15vw]">
          {eyes.map(([left, top, size, lean], i) => (
            <svg
              key={i}
              viewBox="0 0 60 44"
              aria-hidden="true"
              className="absolute min-w-11"
              style={{ left: `${left}%`, top: `${top}%`, width: `${size}vw`, rotate: `${lean}deg` }}
            >
              <path d="M0 0H60V9H0Z" fill="currentColor" />
              <path d="M6 15H54V41H6Z" fill="white" stroke="currentColor" strokeWidth="5" />
              <path d="M23 21H37V35H23Z" fill="currentColor" className="pupil-wide" />
            </svg>
          ))}
          <div className="relative mx-auto flex w-[72vw] flex-col items-center gap-10 md:w-[62vw] md:flex-row md:gap-[4vw]">
            <Link href={`/work/${face.slug}`} className="block w-full shrink-0 -rotate-3 md:w-[26vw]">
              <Image src={face.image} alt={face.alt} sizes="(min-width: 768px) 26vw, 72vw" quality={90} placeholder="blur" className="h-auto w-full" />
            </Link>
            <h2 id="eyes-title" className={`${statement} bg-page`}>He gives the margins eyes. They noticed you.</h2>
          </div>
        </section>
      )}

      {blue && (
        <section aria-labelledby="face-title" className="relative bg-black text-violet">
          <Link href={`/work/${blue.slug}`} className="ml-auto block md:w-[44vw]">
            <Image src={blue.image} alt={blue.alt} sizes="(min-width: 768px) 44vw, 100vw" quality={90} placeholder="blur" className="h-auto w-full" />
          </Link>
          <div className="px-4 py-14 md:absolute md:inset-y-0 md:left-0 md:w-[74vw] md:px-8 md:py-0">
            <h2 id="face-title" className="text-6xl font-extrabold leading-[1.2] tracking-[-0.045em] md:sticky md:top-[24svh] md:text-[9.4vw]">
              <span className="bg-black box-decoration-clone pr-[0.12em]">He takes a face away and leaves weather.</span>
            </h2>
          </div>
        </section>
      )}

      <section aria-labelledby="names-title" className="bg-acid px-4 py-20 text-black md:px-8 md:py-28">
        <h2 id="names-title">
          <span className="sr-only">Many names</span>
          <BlockWord text="MANY NAMES" className="w-full" />
        </h2>
        <ul className="mt-12">
          {names.map((name) => (
            <li key={name} className="name-row border-t-4 border-black py-3 text-[clamp(1.55rem,6.6vw,7rem)] font-extrabold leading-tight tracking-[-0.03em]">
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-xl">
          And one more for work: Unl.imitedart is where the client projects, video editing and social media live.
        </p>
      </section>
    </>
  );
}
