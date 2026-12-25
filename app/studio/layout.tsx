import type { Metadata } from "next";

export const metadata: Metadata = { title: "Editing room", robots: { index: false } };

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
