import logo from "@/lib/logo.json";

const [crown, eyes, teeth] = logo.head;

/** The head with its slabs put back in the wrong order, for pages that went wrong. */
export function LostFace({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="flex min-h-svh flex-col justify-center gap-10 bg-acid px-4 py-16 font-sans text-xl text-black md:flex-row md:items-center md:justify-start md:gap-20 md:px-16">
      <svg viewBox="0 0 140 164" fill="currentColor" fillRule="evenodd" aria-hidden="true" className="w-[62vw] shrink-0 md:w-[34vw]">
        <path d={teeth.d} transform="translate(18 0)" />
        <path d={crown.d} transform="translate(0 46) rotate(180 60 20)" />
        <path d={eyes.d} transform="translate(10 104) rotate(-7 60 24)" />
      </svg>
      <div className="max-w-xl">
        <h1 className="text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] md:text-7xl">{title}</h1>
        {children}
      </div>
    </main>
  );
}
