import Link from "next/link";
import { BlockWord, Head } from "@/components/Logo";
import { Nav } from "@/components/Nav";
import { PointerEyes } from "@/components/PointerEyes";
import { getContact, getShows } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [{ links }, { current, past }] = await Promise.all([getContact(), getShows()]);
  return (
    <div className="min-h-screen bg-black font-sans text-lg leading-relaxed">
      <a href="#main" className="sr-only z-30 bg-black px-4 py-3 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-28">
        Skip to the work
      </a>
      <header className="absolute left-0 top-0 z-20 flex items-start">
        <Link href="/" aria-label="Ace-in-art, home" className="head-link bg-acid p-3 text-black focus-visible:-outline-offset-4">
          <Head className="h-14 w-auto md:h-20" />
        </Link>
        <Nav hasShows={current.length + past.length > 0} />
      </header>
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <PointerEyes />
      <footer className="overflow-hidden bg-black px-4 pb-10 pt-20 text-white md:px-8 md:pt-32">
        <p className="max-w-2xl text-2xl font-bold leading-snug md:text-4xl">
          Want something made, or want one of these?{" "}
          <Link href="/ask" className="text-acid underline underline-offset-8 hover:no-underline">
            Ask Ace
          </Link>
        </p>
        <div className="mt-16 flex items-end gap-[3vw] text-acid">
          <Head className="w-[16%]" />
          <BlockWord text="ACEINART" className="w-[80%]" />
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-12 gap-y-2 text-base">
          <p>All works © Ace (Achilihu Chinedu Emmanuel)</p>
          <ul className="flex flex-wrap gap-x-8">
              {links.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:no-underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
        </div>
      </footer>
    </div>
  );
}
