import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Inter, Sora } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../styles/tokens.css";
import "./globals.css";
import "../styles/season.css";
import UtilityStrip from "@/components/ks/UtilityStrip";
import SiteHeader from "@/components/ks/SiteHeader";
import SiteFooter from "@/components/ks/SiteFooter";
import MobileActionBar from "@/components/ks/MobileActionBar";
import Snow from "@/components/season/Snow";
import { SITE_CONFIG } from "@/lib/constants";
import { XMAS, xmasActive } from "@/lib/season";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Still used by the inner pages (services, about, faq, contact) until they get the new design.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

// Set in Vercel (Production only) so previews and local dev don't pollute the stats.
const gaId = process.env.NEXT_PUBLIC_GA_ID;

// Runs before first paint. Pages are built once, so this is what turns the Christmas theme
// off after XMAS.end, and it restores the visitor's "snow off" choice.
const seasonGuard = `(function(){try{var r=document.documentElement,t=new Intl.DateTimeFormat("en-CA",{timeZone:"Australia/Sydney"}).format(new Date());if(t>"${XMAS.end}")r.removeAttribute("data-season");if(localStorage.getItem("ks-snow")==="off")r.setAttribute("data-snow","off")}catch(e){}})()`;

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | Custom T-Shirt Printing Tallawong`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "custom t-shirt printing Tallawong",
    "DTF printing Sydney",
    "custom event shirts",
    "business uniforms printing",
    "group order tees",
    "local t-shirt printing NSW",
    "KS Web and Wear",
    "custom printing Rouse Hill",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  metadataBase: new URL("https://www.kswebwear.com.au"),
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://kswebwear.com.au",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Custom T-Shirt Printing Tallawong`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Custom T-Shirt Printing`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const xmas = xmasActive();

  return (
    <html
      lang="en-AU"
      className={`${archivo.variable} ${plexMono.variable} ${inter.variable} ${sora.variable}`}
      data-season={xmas ? "xmas" : undefined}
      suppressHydrationWarning
    >
      <body className="font-ks-sans antialiased">
        {xmas && <script dangerouslySetInnerHTML={{ __html: seasonGuard }} />}
        <UtilityStrip />
        <SiteHeader festive={xmas} />
        <main>{children}</main>
        <SiteFooter />
        <MobileActionBar />
        {xmas && <Snow />}
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
