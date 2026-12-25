import { BlockWord } from "@/components/Logo";
import { WorkFigure } from "@/components/WorkFigure";
import { MAP_WIDTH, trails } from "@/lib/map";
import type { Work } from "@/lib/works";

const share = (part: number, whole: number) => `${(part / whole) * 100}%`;

/** Ace's works laid out along four trails. Wide screens get the map; narrow ones walk the same list as a single trail. */
export function WorkMap({ works }: { works: Work[] }) {
  return (
    <div id="map" className="map-ground overflow-hidden text-black">
      {trails.map((trail, trailIndex) => {
        const here = works.filter(({ series }) => series === trail.name);
        const placed = here.filter(({ slug }) => slug in trail.spots);
        // Works Ace adds to a trail have no spot yet, so they gather at its end.
        const added = here.filter(({ slug }) => !(slug in trail.spots));
        if (!here.length) return null;
        return (
          <section key={trail.name} aria-labelledby={`trail-${trail.name}`} style={{ "--land": trail.colour } as React.CSSProperties}>
            <div className="relative lg:aspect-[var(--shape)]" style={{ "--shape": `${MAP_WIDTH} / ${trail.height}` } as React.CSSProperties}>
              <svg viewBox={`0 0 ${MAP_WIDTH} ${trail.height}`} aria-hidden="true" className="absolute inset-0 hidden h-full w-full overflow-visible lg:block">
                <path d={trail.land} fill={trail.colour} />
                <path d={trail.steps.join("")} fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="17 13" />
              </svg>
              <h2
                id={`trail-${trail.name}`}
                className="trail-name bg-[var(--land)] px-4 py-5 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:bg-transparent lg:p-0"
                style={{ "--x": share(trail.heading[0], MAP_WIDTH), "--y": share(trail.heading[1], trail.height), "--ink": trail.ink } as React.CSSProperties}
              >
                <span className="sr-only">{trail.name}</span>
                <BlockWord text={trail.name.toUpperCase()} className="h-12 w-auto lg:h-[4.2vw]" />
              </h2>
              <ol className="ml-4 flex max-w-lg flex-col gap-14 border-l-[5px] border-dashed border-black py-12 pl-7 pr-7 lg:m-0 lg:block lg:max-w-none lg:border-0 lg:p-0">
                {placed.map((work, i) => {
                  const [x, y, width] = trail.spots[work.slug];
                  const narrow = Math.min(100, Math.round(width / 3.6));
                  return (
                    <li
                      key={work.slug}
                      id={work.slug}
                      className={`w-[var(--narrow)] scroll-mt-16 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:w-[var(--w)] ${i % 2 ? "self-end" : ""}`}
                      style={
                        {
                          "--x": share(x, MAP_WIDTH),
                          "--y": share(y, trail.height),
                          "--w": share(width, MAP_WIDTH),
                          "--narrow": `${narrow}%`,
                        } as React.CSSProperties
                      }
                    >
                      <WorkFigure
                        work={work}
                        sizes={`(min-width: 1024px) ${Math.ceil((width / MAP_WIDTH) * 100)}vw, ${narrow}vw`}
                        edge={{ width, seed: trailIndex * 10 + i + 3 }}
                      />
                    </li>
                  );
                })}
              </ol>
            </div>
            {added.length > 0 && (
              <ul aria-label={`New in ${trail.name}`} className="flex flex-wrap items-start gap-12 px-11 py-12 lg:gap-20">
                {added.map((work, i) => (
                  <li key={work.slug} id={work.slug} className="w-60 scroll-mt-16">
                    <WorkFigure work={work} sizes="15rem" edge={{ width: 240, seed: trailIndex * 10 + placed.length + i + 3 }} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
