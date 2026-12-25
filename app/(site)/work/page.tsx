import type { Metadata } from "next";
import Link from "next/link";
import { BlockWord } from "@/components/Logo";
import { WorkFigure } from "@/components/WorkFigure";
import { getWorks } from "@/lib/content";
import { seriesNames } from "@/lib/options";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work" },
  description: "Every work by Ace on this site, whole and in one list.",
};

export default async function WorkIndex({ searchParams }: { searchParams: Promise<{ show?: string | string[] }> }) {
  const { show } = await searchParams;
  const works = await getWorks();
  const filters = [
    { label: "Everything", series: undefined },
    ...seriesNames.filter((name) => works.some((w) => w.series === name)).map((name) => ({ label: name, series: name })),
  ];
  const active = filters.find(({ series }) => series && series.toLowerCase() === show) ?? filters[0];
  const shown = works.filter((w) => !active.series || w.series === active.series);

  return (
    <>
      <div className="bg-acid px-4 pb-6 pt-28 text-black md:px-8 md:pt-32">
        <h1>
          <span className="sr-only">Work</span>
          <BlockWord text="WORK" className="h-20 w-auto md:h-28" />
        </h1>
        <nav aria-label="Filter works" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <li key={filter.label}>
                <Link
                  href={filter.series ? `/work?show=${filter.series.toLowerCase()}` : "/work"}
                  scroll={false}
                  aria-current={filter === active ? "true" : undefined}
                  className="flex min-h-12 items-center border-4 border-black px-3 font-bold md:px-4 md:text-xl hover:bg-white aria-[current=true]:bg-black aria-[current=true]:text-acid focus-visible:-outline-offset-8"
                >
                  {filter.label} {works.filter((w) => !filter.series || w.series === filter.series).length}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Rows fill the width while every picture keeps its own shape. */}
      <ul className="works-list bg-white px-4 py-10 text-black md:px-8">
        {shown.map((work) => (
          <li key={work.slug} style={{ "--ratio": work.image.width / work.image.height } as React.CSSProperties}>
            <WorkFigure work={work} sizes="(min-width: 768px) 33vw, 50vw" />
          </li>
        ))}
      </ul>
    </>
  );
}
