import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Defs from "@/components/Defs";
import SiteFx from "@/components/SiteFx";
import JsonLd from "@/components/JsonLd";
import { Util, Header, Footer, MobileBar, FloatDock } from "@/components/Chrome";
import { site } from "@/lib/site-config";
import { isIndexable } from "@/lib/indexing";
import { SITE_URL } from "@/lib/seo/url";
import { siteGraph } from "@/lib/seo/schema";

/* Fraunces, subset to Latin and pinned at optical size 96 (weights 400 to 600) to keep the download small. */
const fraunces = localFont({ variable: "--font-fraunces", display: "swap", fallback: ["Georgia", "serif"], src: [
  { path: "./fonts/fraunces.woff2", weight: "400 600", style: "normal" },
  { path: "./fonts/fraunces-italic.woff2", weight: "400 600", style: "italic" },
] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: site.name,
  title: { default: "Dentist in Pitampura, Delhi | Ritual Dentistry", template: "%s | Ritual Dentistry" },
  description: "Ritual Dentistry is Dr. Smita Saraf's family and restorative dental clinic in Pitampura, Delhi. Time to talk, a careful exam and a written plan before any treatment.",
  authors: [{ name: site.doctor.name, url: site.doctor.slug }],
  creator: site.doctor.name,
  publisher: site.name,
  category: "Healthcare",
  alternates: { canonical: "/", languages: { "en-IN": "/", "x-default": "/" } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    title: "Dentist in Pitampura, Delhi | Ritual Dentistry",
    description: "Family and restorative dental care in Pitampura, Delhi, led by Dr. Smita Saraf. Careful examinations, clear options and written treatment plans.",
  },
  twitter: { card: "summary_large_image", title: "Ritual Dentistry, Pitampura", description: "Family and restorative dental care in Pitampura, Delhi, led by Dr. Smita Saraf." },
  manifest: "/manifest.webmanifest",
  robots: isIndexable
    ? { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 }
    : "noindex,nofollow",
  icons: { icon: "/favicon.ico" },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "Pitampura, Delhi",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};
export const viewport: Viewport = { themeColor: "#FBF6F1", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM guide" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full content for LLMs" />
        <link rel="author" href="/humans.txt" />
        <JsonLd graph={siteGraph()} />
      </head>
      <body>
        <a className="skip" href="#top">Skip to content</a>
        <Defs />
        <div id="prog" />
        <Util />
        <Header />
        {children}
        <Footer />
        <MobileBar />
        <FloatDock />
        <SiteFx />
      </body>
    </html>
  );
}
