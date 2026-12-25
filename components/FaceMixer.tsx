"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const sources = {
  yellow: "yellow-portrait",
  swirl: "blue-wall-portrait",
  block: "notebook-block-face",
  crown: "notebook-crowned-form",
  spike: "notebook-spiked-head",
  green: "four-colour-portrait",
  red: "four-colour-portrait",
  purple: "four-colour-portrait",
};
type Face = keyof typeof sources;

// The lists differ in length so pressing the button keeps finding new combinations.
type Strip = { part: string; colour: string; faces: Face[] };
const allStrips: Strip[] = [
  { part: "Head", colour: "bg-page", faces: ["block", "yellow", "crown", "swirl", "spike"] },
  { part: "Eyes", colour: "bg-[#850605]", faces: ["red", "block", "swirl", "purple", "spike", "yellow", "green", "crown"] },
  { part: "Mouth", colour: "bg-[#83771F]", faces: ["yellow", "crown", "swirl", "block"] },
];

/** Every combination has its own number, from 1 to the total, so a face can be shared. */
function toNumber(strips: Strip[], turns: number[]) {
  return strips.reduce((n, { faces }, i) => n * faces.length + (turns[i] % faces.length), 0) + 1;
}
function fromNumber(strips: Strip[], number: number) {
  let n = number - 1;
  return strips
    .toReversed()
    .map(({ faces }) => {
      const turn = n % faces.length;
      n = Math.floor(n / faces.length);
      return turn;
    })
    .toReversed();
}

/** Three slices of different works that slide past each other to make a new face. */
export function FaceMixer({ titles }: { titles: Record<string, string> }) {
  // A work Ace has taken off the site takes its slices with it.
  const strips = useMemo(
    () => allStrips.map((strip) => ({ ...strip, faces: strip.faces.filter((face) => sources[face] in titles) })),
    [titles],
  );
  const total = strips.reduce((n, { faces }) => n * faces.length, 1);
  const [turns, setTurns] = useState([0, 0, 0]);
  const [status, setStatus] = useState("");
  const number = toNumber(strips, turns);
  const current = strips.map(({ faces }, i) => faces[turns[i] % faces.length]);

  // A shared link names a face; show it once the page has started.
  useEffect(() => {
    const asked = Number(new URLSearchParams(location.search).get("face"));
    if (!Number.isInteger(asked) || asked < 1 || asked > total) return;
    const frame = requestAnimationFrame(() => setTurns(fromNumber(strips, asked)));
    return () => cancelAnimationFrame(frame);
  }, [strips, total]);

  async function share() {
    const url = `${location.origin}/?face=${number}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatus(`Link to face ${number} copied`);
    } catch {
      setStatus(url);
    }
  }

  if (!total) return null;

  return (
    <div>
      <div className="arrive overflow-hidden bg-black">
        {strips.map(({ part, colour, faces }, i) => {
          const turn = turns[i];
          return (
            <button
              key={part}
              type="button"
              onClick={() => setTurns((t) => t.map((n, j) => (j === i ? n + 1 : n)))}
              aria-label={`Change the ${part.toLowerCase()}. Now from ${titles[sources[current[i]]]}`}
              className={`strip block ${colour} h-[max(21svh,11.25vw)] w-full overflow-hidden`}
            >
              {/* The one leaving, the one showing and the one waiting. */}
              {[turn - 1, turn, turn + 1].filter((n) => n >= 0).map((n) => (
                <Image
                  key={n}
                  src={`/faces/${faces[n % faces.length]}-${i}.jpg`}
                  alt=""
                  fill
                  sizes="max(100vw, 187svh)"
                  loading="eager"
                  fetchPriority={n === turn ? "high" : "low"}
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.1,1)]"
                  style={{ transform: `translateX(${(n - turn) * (i % 2 ? -100 : 100)}%)` }}
                />
              ))}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-3 bg-acid px-4 pt-4 text-black md:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button
            type="button"
            onClick={() => setTurns((t) => t.map((n) => n + 1))}
            className="min-h-12 bg-black px-5 text-xl font-bold text-acid hover:bg-white hover:text-black"
          >
            Make another face
          </button>
          <button type="button" onClick={share} className="min-h-12 text-left text-xl font-bold tabular-nums underline focus-visible:outline-offset-4 underline-offset-4 hover:no-underline">
            Share face {number} of {total}
          </button>
          <span role="status" className="break-all">{status}</span>
        </div>
        <dl aria-live="polite" className="grid gap-x-8 sm:grid-cols-3">
          {strips.map(({ part }, i) => {
            const slug = sources[current[i]];
            return (
              <div key={part} className="flex gap-2 sm:block">
                <dt className="w-14 font-bold">{part}</dt>
                <dd>
                  <Link href={`/work/${slug}`} className="inline-block underline underline-offset-4 hover:no-underline">
                    {titles[slug]}
                  </Link>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
