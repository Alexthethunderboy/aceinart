import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const body = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Ace-in-art", template: "%s | Ace-in-art" },
  description: "A map of works by Ace: places, characters, heads and signals.",
  openGraph: { siteName: "Ace-in-art", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable}>
      <body>{children}</body>
    </html>
  );
}
