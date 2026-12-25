"use client";

import { useState, ViewTransition } from "react";
import Image from "next/image";
import { CloseLook } from "@/components/CloseLook";
import type { Version } from "@/lib/works";

type Props = {
  slug: string;
  title: string;
  /** The main picture first, then any other versions of it. */
  versions: Version[];
  sizes: string;
  /** Laid over the picture. */
  children?: React.ReactNode;
};

/** The whole work, never larger than its file, with a switch between its versions. */
export function WorkPicture({ slug, title, versions, sizes, children }: Props) {
  const [shown, setShown] = useState(0);
  const { image, alt } = versions[shown];
  return (
    <>
      <div className="relative">
        <CloseLook title={title} image={image} alt={alt}>
          <div className="relative mx-auto" style={{ maxWidth: image.width }}>
            <ViewTransition name={`work-${slug}`}>
              <Image key={shown} src={image} alt={alt} sizes={sizes} quality={90} preload={shown === 0} placeholder="blur" className="h-auto w-full" />
            </ViewTransition>
            {children}
          </div>
        </CloseLook>
      </div>
      {versions.length > 1 && (
        <div className="bg-[var(--bg)] px-4 pb-4 pt-5 md:px-0 md:pr-8">
          <h2 id="versions-title" className="text-xl font-bold">{versions.length} versions</h2>
          <ul aria-labelledby="versions-title" className="mt-3 flex flex-wrap items-end gap-4">
            {versions.map((version, i) => (
              <li key={version.label} className="w-24 sm:w-32">
                <button
                  type="button"
                  aria-pressed={i === shown}
                  onClick={() => setShown(i)}
                  className="group block w-full text-left focus-visible:outline-offset-4"
                >
                  <Image src={version.image} alt="" sizes="8rem" className="h-auto w-full border-4 border-transparent group-aria-[pressed=true]:border-current" />
                  <span className="mt-1 block text-base font-bold leading-tight underline-offset-4 group-hover:underline">{version.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
