import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE } from "@/config/site";
import { Analytics } from "@vercel/analytics/next";
import { FirstPartyAnalytics } from "@/components/FirstPartyAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Free Browser-Local BibTeX Auditor & AI LaTeX/Word Cleaner`,
    template: "%s",
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Academic Citation & AI Typesetting Micro-Tools`,
    description: SITE.description,
    url: SITE.url,
    images: [
      {
        url: "/og/citeflow-default.png",
        width: 1200,
        height: 630,
        alt: "CiteFlow Tools — citation checks and LaTeX cleanup in the browser",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: ["/og/citeflow-default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "M-TvYfDzHURUBZXICOarn8jea0MZPsC4KAHPlk1zAjI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <FirstPartyAnalytics />
      </body>
    </html>
  );
}
