"use client";

import { useState } from "react";

const things = ["a face", "a word built from blocks", "a picture edited past recognition", "a drawing", "something without a name yet"];
const places = ["a wall", "a shirt", "a screen", "a cover", "a place I haven't decided"];

const field =
  "min-h-14 w-full border-4 border-black bg-white px-3 text-xl font-bold text-black md:w-auto md:max-w-full md:text-4xl";

/** Builds a first message to Ace. Nothing is sent or stored: the visitor copies it or opens their mail. */
export function AskForm({ work, email, link }: { work?: string; email: string | null; link: { label: string; url: string } }) {
  const [thing, setThing] = useState(things[0]);
  const [place, setPlace] = useState(places[0]);
  const [when, setWhen] = useState("");
  const [more, setMore] = useState("");
  const [status, setStatus] = useState("");

  const message = [
    work ? `Hey Ace. I'm asking about "${work}".` : `Hey Ace. I want ${thing} for ${place}.`,
    when.trim() && `I need it by ${when.trim()}.`,
    more.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Copied. Paste it wherever you talk to Ace.");
    } catch {
      setStatus("Your browser blocked copying. Select the message and copy it by hand.");
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6 text-3xl font-extrabold leading-tight tracking-[-0.02em] md:text-5xl">
        <p>Hey Ace.</p>
        {work ? (
          <p>I&apos;m asking about &ldquo;{work}&rdquo;.</p>
        ) : (
          <>
            <label className="flex flex-wrap items-center gap-x-4 gap-y-2">
              I want
              <select value={thing} onChange={(e) => setThing(e.target.value)} className={field}>
                {things.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="flex flex-wrap items-center gap-x-4 gap-y-2">
              for
              <select value={place} onChange={(e) => setPlace(e.target.value)} className={field}>
                {places.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
          </>
        )}
        <label className="flex flex-wrap items-center gap-x-4 gap-y-2">
          I need it by
          <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="any day" maxLength={80} className={`${field} placeholder:text-black/60`} />
        </label>
        <label className="block">
          And another thing:
          <textarea value={more} onChange={(e) => setMore(e.target.value)} rows={4} maxLength={1500} className="mt-3 block w-full border-4 border-black bg-white p-3 text-xl font-medium leading-snug tracking-normal text-black" />
        </label>
      </form>

      <section aria-labelledby="message-title" className="self-start bg-black p-5 text-white md:p-8">
        <h2 id="message-title" className="text-xl font-bold">Your message</h2>
        <p className="mt-4 whitespace-pre-wrap break-words text-xl leading-snug">{message}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="min-h-12 bg-acid px-5 text-xl font-bold text-black hover:bg-white">
            Copy message
          </button>
          {email && (
            <a
              href={`mailto:${encodeURI(email)}?subject=${encodeURIComponent("Hey Ace")}&body=${encodeURIComponent(message)}`}
              className="flex min-h-12 items-center border-4 border-acid px-5 text-xl font-bold text-acid hover:border-white hover:text-white"
            >
              Email it to Ace
            </a>
          )}
        </div>
        <p role="status" className="mt-4 min-h-7">{status}</p>
        {!email && (
          <p>
            Copy your message, then paste it to{" "}
            <a href={link.url} className="inline-block py-2 font-bold text-acid underline underline-offset-4 hover:no-underline">Ace on {link.label}</a>.
          </p>
        )}
      </section>
    </div>
  );
}
