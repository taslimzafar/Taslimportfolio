import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "MD Taslim — Software Developer & Applied AI",
  description:
    "Explore MD Taslim’s work in document search, browser machine learning and responsive web development.",
  verification: { google: "HoSogLRKyeKm49rn6z6HAumT6zhV4euFd0yxOm6ZruU" },
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "MD Taslim — Full-stack developer",
    images: ["/portrait.webp"],
    type: "website",
  },
  twitter: { card: "summary", images: ["/portrait.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "MD Taslim",
              url: siteUrl,
              jobTitle: "Full-stack developer",
              sameAs: [
                "https://github.com/taslimzafar",
                "https://www.linkedin.com/in/md-taslim-developer/",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
