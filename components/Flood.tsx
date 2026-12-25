"use client";

import { useState } from "react";

const paints = [
  { name: "Yellow", value: "#FFE600" },
  { name: "Red", value: "#FF3B24" },
  { name: "Green", value: "#19B81F" },
  { name: "Violet", value: "#8C82FF" },
  { name: "Pink", value: "#FF6FD0" },
  { name: "Orange", value: "#FF9A1F" },
];

/** Floods a picture and its room with one colour, the way Ace's portraits work. */
export function Flood({ picture, children }: { picture: React.ReactNode; children: React.ReactNode }) {
  const [paint, setPaint] = useState(paints[0]);
  return (
    <div className="flex flex-col text-black transition-colors duration-300 md:flex-row" style={{ backgroundColor: paint.value }}>
      <div className="relative md:w-1/2">
        <div className="grayscale">{picture}</div>
        <div className="absolute inset-0 mix-blend-multiply transition-colors duration-300" style={{ backgroundColor: paint.value }} />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-10 px-4 py-14 md:px-[5vw]">
        {children}
        <ul className="grid max-w-xl grid-cols-3 gap-2">
          {paints.map((p) => (
            <li key={p.name}>
              <button
                type="button"
                aria-pressed={p === paint}
                onClick={() => setPaint(p)}
                className="min-h-16 w-full border-4 border-black text-xl font-bold aria-[pressed=true]:bg-black aria-[pressed=true]:text-white"
                style={p === paint ? undefined : { backgroundColor: p.value }}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
