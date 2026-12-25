"use client";

import Link from "next/link";
import { LostFace } from "@/components/LostFace";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <LostFace title="That broke.">
      <p className="mt-6">Something went wrong on our side. Trying again usually puts the face back together.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6 font-bold">
        <button type="button" onClick={() => retry()} className="min-h-12 bg-black px-5 text-acid hover:bg-white hover:text-black">Try again</button>
        <Link href="/" className="flex min-h-11 items-center underline underline-offset-8 hover:no-underline">Go home</Link>
      </div>
    </LostFace>
  );
}
