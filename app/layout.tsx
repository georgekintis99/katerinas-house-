import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { property } from "@/lib/mockData"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Katerina's House | Beach Vacation Rental in Kalamata, Greece",
    template: "%s | Katerina's House",
  },
  description:
    "Stay 100m from the beach at Katerina's House — a private 2-bedroom holiday home in Kalamata, Greece. 5-star rated on Airbnb. Private garden, full kitchen, SUP board & beach equipment. Book direct and save.",
  keywords: [
    "Kalamata holiday rental",
    "Greece beach house",
    "Kalamata vacation rental",
    "Peloponnese accommodation",
    "holiday home Kalamata",
    "Airbnb Kalamata",
    "beach rental Greece",
    "Katerinas House",
  ],
  authors: [{ name: "Katerina's House" }],
  creator: "Katerina's House",
  metadataBase: new URL("https://katerinashouse.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://katerinashouse.com",
    siteName: "Katerina's House",
    title: "Katerina's House | Beach Vacation Rental in Kalamata, Greece",
    description:
      "Private 2-bedroom home just 100m from the beach in Kalamata, Greece. 5-star Airbnb with private garden, full kitchen & SUP board. Book direct.",
    images: [
      {
        url: "https://customer-assets.emergentagent.com/job_beach-rental-gr/artifacts/oaoojceu_IMG_3748.jpg",
        width: 1200,
        height: 630,
        alt: "Katerina's House — Kalamata Beach Rental",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Katerina's House | Beach Vacation Rental in Kalamata, Greece",
    description:
      "Private 2-bedroom home just 100m from the beach in Kalamata, Greece. 5-star Airbnb with private garden & SUP board.",
    images: [
      "https://customer-assets.emergentagent.com/job_beach-rental-gr/artifacts/oaoojceu_IMG_3748.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://katerinashouse.com",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VacationRental",
              name: property.name,
              description: property.longDescription,
              url: property.website,
              telephone: property.phone,
              email: property.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Mesogeion 31",
                addressLocality: "Kalamata",
                addressRegion: "Peloponnese",
                postalCode: "24100",
                addressCountry: "GR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: property.coordinates.lat,
                longitude: property.coordinates.lng,
              },
              numberOfRooms: property.bedrooms,
              occupancy: { "@type": "QuantitativeValue", maxValue: property.maxGuests },
              amenityFeature: [
                "Private Garden",
                "SUP Board",
                "Beach Equipment",
                "Air Conditioning",
                "Full Kitchen",
                "Wi-Fi",
                "Washing Machine",
                "Free Parking",
                "100m to Beach",
              ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: property.rating,
                reviewCount: property.reviewCount,
                bestRating: 5,
                worstRating: 1,
              },
              sameAs: [property.airbnbUrl],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
