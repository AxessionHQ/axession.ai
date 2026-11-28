import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { Inter, IBM_Plex_Mono, Jost } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "../styles/index.css";
import { Metadata } from "next";
import { SOCIAL_IMAGE, SHORT_DEFINITION } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

// Data face for case IDs, times and amounts (technical-specs/54 design §4.2).
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

// Jost (geometric sans, Google Fonts). Loaded as a variable so `font-jost` works without extra requests. It is not the
// body face: use the `font-jost` class where a section wants it. Weights are the ones a display heading would use.
const jost = Jost({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rancada.com'),
  title: {
    default: "Rancada — Warehouse, Plant and Freight Operations, Automated",
    template: "%s | Rancada"
  },
  // Plain definition. Pages set their own descriptions.
  description: SHORT_DEFINITION,
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://rancada.com",
    siteName: "Rancada",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SOCIAL_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Libertinus Math is not in next/font's Google list, so it stays on the stylesheet link (display=swap). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Libertinus+Math&display=swap" rel="stylesheet" />
      </head>
      <body className={`bg-rc-cream text-rc-body ${inter.variable} ${plexMono.variable} ${jost.variable}`} style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_MEAS_ID} />
    </html>
  );
}
