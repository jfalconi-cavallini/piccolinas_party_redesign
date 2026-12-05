import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-300.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-300-italic.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource-variable/jost";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.piccolinasparty.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Piccolinas Party | Event Design & Rentals in Merced, CA",
    template: "%s | Piccolinas Party",
  },
  description:
    "Luxury event design and party rentals in Merced, California since 2005. Weddings, quinceañeras, celebrations, custom centerpieces, piñatas, tables, chairs, tents and more across the Central Valley.",
  keywords: [
    "wedding decorations Merced",
    "quinceañera decorations Merced",
    "event design Central Valley",
    "party rentals Merced CA",
    "table and chair rentals Merced",
    "tent rentals Merced",
    "custom piñatas Merced",
    "custom centerpieces",
    "Piccolinas Party",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Piccolinas Party | Event Design & Rentals",
    description:
      "Weddings, quinceañeras and celebrations designed in Merced, California since 2005.",
    type: "website",
    locale: "en_US",
    siteName: "Piccolinas Party",
  },
  twitter: {
    card: "summary_large_image",
    title: "Piccolinas Party | Event Design & Rentals",
    description:
      "Weddings, quinceañeras and celebrations designed in Merced, California since 2005.",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6f0",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Piccolinas Party Decoration & Rental",
  description:
    "Event design studio and party rental company specializing in weddings, quinceañeras and celebrations.",
  url: siteUrl,
  foundingDate: "2005",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Merced",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: "Central Valley, California",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
