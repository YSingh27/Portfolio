import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { keywords, profile, siteUrl } from "@/data/portfolio";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  // Required for absolute OG/canonical URLs. See `siteUrl` in data/portfolio.ts.
  metadataBase: new URL(siteUrl),
  title,
  description: profile.tagline,
  keywords,
  authors: [{ name: profile.name, url: profile.socials.github }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: title,
    title,
    description: profile.tagline,
    locale: "en_US",
    // og:image tags come from app/opengraph-image.tsx.
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.tagline,
    // twitter:image tags come from app/twitter-image.tsx.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
