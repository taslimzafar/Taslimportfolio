import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
export const metadata: Metadata = {
  title: "MD Taslim — Full-stack developer & applied AI",
  description:
    "Explore MD Taslim’s work in browser machine learning, crowdfunding and responsive web development.",
  verification: { google: "HoSogLRKyeKm49rn6z6HAumT6zhV4euFd0yxOm6ZruU" },
  metadataBase: new URL("https://mdtaslim.com"),
  openGraph: {
    title: "MD Taslim — Full-stack developer",
    images: ["/portrait.png"],
    type: "website",
  },
  twitter: { card: "summary", images: ["/portrait.png"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2ZKXXR7QD2"
        ></Script>
        <Script id="google-analytics">
          {`window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag('config', 'G-2ZKXXR7QD2');
        `}
        </Script>
      </body>
    </html>
  );
}
