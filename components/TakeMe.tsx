"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/** Opens a work picked at random. Without scripts it is a plain link to the first one. */
export function TakeMe({ slugs, children, className }: { slugs: string[]; children: React.ReactNode; className?: string }) {
  const router = useRouter();
  return (
    <Link
      href={`/work/${slugs[0]}`}
      prefetch={false}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        router.push(`/work/${slugs[Math.floor(Math.random() * slugs.length)]}`);
      }}
    >
      {children}
    </Link>
  );
}
