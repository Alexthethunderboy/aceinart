import type { Metadata } from "next";
import Link from "next/link";
import { LostFace } from "@/components/LostFace";

export const metadata: Metadata = { title: "Not here" };

export default function NotFound() {
  return (
    <LostFace title="Wrong face.">
      <p className="mt-6">This page doesn&apos;t exist, or it moved without telling anyone.</p>
      <p className="mt-8 flex flex-wrap gap-x-8 font-bold underline underline-offset-8">
        <Link href="/work" className="flex min-h-11 items-center hover:no-underline">See every work</Link>
        <Link href="/" className="flex min-h-11 items-center hover:no-underline">Go home</Link>
      </p>
    </LostFace>
  );
}
