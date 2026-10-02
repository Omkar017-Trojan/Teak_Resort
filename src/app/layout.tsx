import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://teakresort.in"),
  title: "Teak Resort Karjat — Luxury Resort Near Mumbai | 4.5★ Rated",
  description:
    "Teak Resort in Savele, Karjat — 40 rooms, swimming pool, restaurant & events up to 650 guests. 4.5★ from 1,168 reviews. Enquire on WhatsApp for bookings.",
  keywords: [
    "Teak Resort",
    "resort in Karjat",
    "Karjat resort",
    "resort near Mumbai",
    "wedding venue Karjat",
    "weekend getaway Karjat",
    "family resort Karjat",
  ],
  openGraph: {
    title: "Teak Resort Karjat — Luxury Resort Near Mumbai",
    description:
      "Explore rooms, amenities, packages & gallery. Enquire on WhatsApp in one tap. Savele, Karjat.",
    type: "website",
    locale: "en_IN",
    siteName: "Teak Resort",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Teak Resort",
  image: "https://teakresort.in/images/Main_Logo.jpg",
  logo: "https://teakresort.in/images/Main_Logo.jpg",
  url: "https://teakresort.in",
  telephone: "+91-73042-07783",
  address: {
    "@type": "PostalAddress",
    streetAddress: "House No.865, Survey No.52/2, 52/3, Savele",
    addressLocality: "Karjat",
    addressRegion: "Maharashtra",
    postalCode: "410201",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 18.935152,
    longitude: 73.366574,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "1168",
  },
  sameAs: ["https://www.instagram.com/teak.resort"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="min-h-screen">
      <body className="overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}