import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const body = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Ace-in-art", template: "%s | Ace-in-art" },
  description: "Faces, neon, block letters and notebook pages by Ace.",
  openGraph: { siteName: "Ace-in-art", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  // Remove at release, once Alex approves publishing.
  robots: { index: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable}>
      <body>{children}</body>
    </html>
  );
}
