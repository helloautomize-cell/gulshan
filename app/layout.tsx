import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Defs from "@/components/Defs";
import SiteFx from "@/components/SiteFx";
import { Util, Header, Footer, MobileBar, FloatDock } from "@/components/Chrome";
import { site } from "@/lib/site-config";

/* Fraunces, subset to Latin and pinned at optical size 96 (weights 400 to 600) to keep the download small. */
const fraunces = localFont({ variable: "--font-fraunces", display: "swap", fallback: ["Georgia", "serif"], src: [
  { path: "./fonts/fraunces.woff2", weight: "400 600", style: "normal" },
  { path: "./fonts/fraunces-italic.woff2", weight: "400 600", style: "italic" },
] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Dentist in Pitampura, Delhi | Ritual Dentistry, Dr. Smita Saraf", template: "%s | Ritual Dentistry, Pitampura" },
  description: "Ritual Dentistry is Dr. Smita Saraf's family and restorative dental clinic in Pitampura, Delhi. Time to talk, a careful exam and a written plan before any treatment.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  icons: { icon: "/favicon.ico" },
};
export const viewport: Viewport = { themeColor: "#FBF6F1", width: "device-width", initialScale: 1, viewportFit: "cover" };

const ld = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": site.url + "/#clinic",
  name: site.name,
  url: site.url + "/",
  telephone: "+911147095030",
  email: site.email,
  image: site.url + "/img/exterior.webp",
  address: { "@type": "PostalAddress", streetAddress: `${site.address.line1}, near Ram Mandir`, addressLocality: "Pitampura, Delhi", postalCode: site.address.pin, addressRegion: "Delhi", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "20:00" }],
  hasMap: site.maps.link,
  sameAs: [site.social.instagram, site.social.facebook],
  founder: { "@type": "Person", name: site.doctor.name },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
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
