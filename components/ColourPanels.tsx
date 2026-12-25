"use client";

import { useState } from "react";

const colours = [
  { name: "green", value: "#19B81F" },
  { name: "yellow", value: "#FFE600" },
  { name: "red", value: "#FF3B24" },
  { name: "purple", value: "#DB4BDB" },
];

/** Buttons laid over the four-colour portrait. Pressing a panel paints the room around it that colour. */
export function ColourPanels() {
  const [active, setActive] = useState(2);
  return (
    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
      {colours.map(({ name, value }, i) => (
        <button
          key={name}
          type="button"
          aria-pressed={i === active}
          aria-label={`Paint the room ${name}`}
          onClick={(e) => {
            // The picture underneath opens the close view when clicked.
            e.stopPropagation();
            setActive(i);
            e.currentTarget.closest<HTMLElement>(".room")?.style.setProperty("--bg", value);
          }}
          className="strip cursor-pointer"
        />
      ))}
    </div>
  );
}
