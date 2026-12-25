import type { Metadata } from "next";
import Image from "next/image";
import { AskForm } from "@/components/AskForm";
import { BlockWord } from "@/components/Logo";
import { getContact, getWorks } from "@/lib/content";
import { fullTitle } from "@/lib/works";

export const metadata: Metadata = {
  title: "Ask Ace",
  alternates: { canonical: "/ask" },
  description: "Ask Ace to make something, or ask about a work you have seen here.",
};

export default async function AskPage({ searchParams }: { searchParams: Promise<{ about?: string | string[] }> }) {
  const { about } = await searchParams;
  const [works, { email, links }] = await Promise.all([getWorks(), getContact()]);
  const work = works.find(({ slug }) => slug === about);

  return (
    <div className="bg-[#FF3B24] px-4 pb-24 pt-28 text-black md:px-8 md:pb-36 md:pt-40">
      <h1>
        <span className="sr-only">Ask Ace</span>
        <BlockWord text="ASK ACE" className="w-full" />
      </h1>
      {work && <Image src={work.image} alt={work.alt} sizes="12rem" className="mt-10 h-auto w-32 md:w-48" />}
      <div className="mt-12 md:mt-16">
        <AskForm key={work?.slug} work={work && fullTitle(work)} email={email} link={links[0]} />
      </div>
    </div>
  );
}
