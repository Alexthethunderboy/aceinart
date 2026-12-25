"use client";

import { useState } from "react";
import { BlockWord } from "@/components/Logo";
import { toBlockText } from "@/lib/letters";

/** Whatever the visitor types, set in Ace's sliced letters. */
export function WordMachine() {
  const [text, setText] = useState("Weird on purpose");
  const words = toBlockText(text).split(" ").filter(Boolean);

  return (
    <div>
      <label className="block text-xl font-bold">
        Type something
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={36}
          spellCheck={false}
          autoComplete="off"
          className="mt-2 block min-h-14 w-full max-w-xl border-4 border-black bg-white px-3 text-2xl font-bold"
        />
      </label>
      <div aria-hidden="true" className="mt-12 flex min-h-[42vw] flex-wrap content-start items-start gap-x-[5vw] gap-y-[3vw] md:min-h-[30vw]">
        {words.map((word, i) => (
          <BlockWord key={i} text={word} className="typed h-auto max-h-[24vw] max-w-full md:max-h-[13vw]" />
        ))}
      </div>
    </div>
  );
}
