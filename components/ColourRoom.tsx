"use client";

import { useState } from "react";

const colours = [
  { name: "green", value: "#19B81F" },
  { name: "yellow", value: "#FFE600" },
  { name: "red", value: "#FF3B24" },
  { name: "purple", value: "#DB4BDB" },
];

/** Pressing a panel of the four-colour portrait paints the whole section that colour. */
export function ColourRoom({ picture, children }: { picture: React.ReactNode; children: React.ReactNode }) {
  const [active, setActive] = useState(2);
  return (
    <section aria-labelledby="colour-title" className="text-black transition-colors duration-300" style={{ background: colours[active].value }}>
      <div className="relative">
        {picture}
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
          {colours.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              aria-label={`Paint the room ${name}`}
              onClick={() => setActive(i)}
              className="strip"
            />
          ))}
        </div>
      </div>
      {children}
    </section>
  );
}
