"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Map" },
  { href: "/work", label: "Work" },
  { href: "/shows", label: "Shows" },
  { href: "/ace", label: "Ace" },
  { href: "/ask", label: "Ask" },
];

export function Nav({ hasShows }: { hasShows: boolean }) {
  const path = usePathname();
  return (
    <nav aria-label="Main">
      <ul className="flex bg-black text-white">
        {links.filter(({ href }) => hasShows || href !== "/shows").map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="flex min-h-11 items-center px-3 font-bold hover:bg-white hover:text-black focus-visible:-outline-offset-4 aria-[current=page]:bg-acid aria-[current=page]:text-black md:px-4"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
