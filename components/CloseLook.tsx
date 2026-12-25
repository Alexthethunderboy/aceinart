"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";

/** The work at full resolution in a scrollable dialog, opened at the point that was clicked. */
export function CloseLook({ title, image, alt, children }: { title: string; image: StaticImageData; alt: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);

  function open(x = 0.5, y = 0.35) {
    dialog.current?.showModal();
    const el = pane.current;
    if (!el) return;
    el.scrollTo(x * el.scrollWidth - el.clientWidth / 2, y * el.scrollHeight - el.clientHeight / 2);
  }

  return (
    <>
      <div
        className="cursor-zoom-in"
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          open((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
        }}
      >
        {children}
      </div>
      <button
        type="button"
        onClick={() => open()}
        className="absolute bottom-0 left-0 min-h-12 bg-[var(--fg)] px-5 text-xl font-bold text-[var(--bg)] hover:underline md:bottom-auto md:left-auto md:right-0 md:top-0"
      >
        Look closer
      </button>

      <dialog
        ref={dialog}
        aria-label={`${title}, close view`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0"
      >
        <div
          ref={pane}
          tabIndex={0}
          role="region"
          aria-label="Scroll to move around the work"
          className="flex h-full w-full overflow-auto overscroll-contain focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src={image}
            alt={alt}
            unoptimized
            className="m-auto h-auto max-w-none"
            style={{ width: image.width }}
          />
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="fixed right-4 top-4 min-h-11 bg-acid px-5 font-sans font-bold text-black hover:bg-white"
        >
          Close
        </button>
      </dialog>
    </>
  );
}
