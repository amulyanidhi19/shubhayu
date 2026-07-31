import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import SmoothScroll from "@/components/ui/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shubhayusengupta.com"),
  title: {
    default: `${site.name} · ${site.brand}`,
    template: `%s · ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "Shubhayu Sengupta",
    "Talent Advisory",
    "Fractional CHRO",
    "HR consulting",
    "Total Rewards",
    "Org design",
    "People strategy",
    "CHRO",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} · ${site.brand}`,
    description: site.metaDescription,
    type: "website",
    locale: "en_US",
    siteName: `${site.name} · ${site.brand}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.brand}`,
    description: site.metaDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e1430",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
