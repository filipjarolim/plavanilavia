import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { metadataFor } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Source_Sans_3({
  variable: "--font-sans-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

const home = metadataFor("home");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Plavání Lavia Brno | Plavecká škola Lavia — kurzy pro všechny věkové kategorie",
    template: "%s | Plavání Lavia Brno",
  },
  description: home.description,
  applicationName: site.name,
  authors: [{ name: site.person, url: site.url }],
  creator: site.person,
  publisher: site.name,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    ...home.openGraph,
    type: "website",
    locale: "cs_CZ",
    siteName: site.name,
  },
  twitter: home.twitter,
};

export const viewport = {
  themeColor: "#0e2433",
  width: "device-width" as const,
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="cs"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd />
        <a className="skip-link" href="#obsah">
          Přeskočit na obsah
        </a>
        <Header />
        <main id="obsah" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
