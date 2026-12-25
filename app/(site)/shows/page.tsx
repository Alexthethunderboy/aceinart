import type { Metadata } from "next";
import Link from "next/link";
import { BlockWord } from "@/components/Logo";
import { getShows, type Show } from "@/lib/content";

export const metadata: Metadata = {
  title: "Shows",
  description: "Where to see Ace's work in person.",
  alternates: { canonical: "/shows" },
};

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function ShowList({ shows }: { shows: Show[] }) {
  return (
    <ul className="max-w-5xl">
      {shows.map(({ _id, title, place, starts, ends, link, note }) => (
        <li key={_id} className="border-t-4 border-current bg-page py-6">
          <h3 className="break-words text-3xl font-extrabold leading-tight md:text-5xl">{title}</h3>
          <p className="mt-2 text-xl font-bold">{place}</p>
          <p className="text-xl">
            {ends && ends !== starts ? day.formatRange(new Date(starts), new Date(ends)) : day.format(new Date(starts))}
          </p>
          {note && <p className="mt-2 max-w-prose whitespace-pre-line break-words">{note}</p>}
          {link?.startsWith("https://") && (
            <a href={link} className="mt-2 inline-block break-words py-2 text-xl font-bold underline decoration-4 underline-offset-8 hover:no-underline">
              More about {title}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function ShowsPage() {
  const { current, past } = await getShows();
  return (
    <div className="ruled min-h-[80svh] px-4 pb-24 pt-28 text-pen md:px-8 md:pt-40">
      <h1>
        <span className="sr-only">Shows</span>
        <BlockWord text="SHOWS" className="w-full" />
      </h1>
      <div className="mt-16">
        {current.length ? (
          <>
            <h2 className="sr-only">On now or coming up</h2>
            <ShowList shows={current} />
          </>
        ) : (
          <>
            {/* A frame with nothing in it, hung badly. */}
            <div className="flex aspect-[4/3] w-full max-w-xl -rotate-3 items-center justify-center border-[14px] border-pen bg-page p-6 md:border-[22px]">
              <p className="text-center text-3xl font-extrabold leading-tight md:text-4xl">Nothing is hanging right now.</p>
            </div>
            <Link href="/work" className="mt-14 inline-flex min-h-11 items-center bg-page text-xl font-bold underline decoration-4 underline-offset-8 hover:no-underline">
              See the work here instead
            </Link>
          </>
        )}
      </div>
      {past.length > 0 && (
        <section aria-labelledby="past-title" className="mt-24">
          <h2 id="past-title" className="mb-6 text-4xl font-extrabold tracking-[-0.03em] md:text-6xl">Already came down</h2>
          <ShowList shows={past} />
        </section>
      )}
    </div>
  );
}
