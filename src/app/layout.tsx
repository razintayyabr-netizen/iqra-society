import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PayPalProvider from "@/components/PayPalProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1b5e20",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://iqrasociety.org"),
  title: {
    default: "Iqra Society | Donate to Educate Rohingya Children — Support Islamic Education in Myanmar",
    template: "%s | Iqra Society",
  },
  description:
    "Iqra Society is a Rohingya-founded non-profit teaching the Noble Quran and providing education to children in Myanmar. Donate from USA, Canada, UK, Europe, or Middle East to help end the educational genocide.",
  keywords: [
    // Core brand
    "Iqra Society",
    "Rohingya education",
    "Rohingya children education",
    "Islamic education Myanmar",
    "Quran teaching Rohingya",
    // USA-targeted
    "donate to Rohingya charity USA",
    "Rohingya education nonprofit America",
    "support Rohingya children United States",
    "Muslim charity USA",
    "Islamic charity donation USA",
    "help Rohingya refugees donate",
    // Canada-targeted
    "Rohingya charity Canada",
    "donate Rohingya education Canada",
    "Muslim nonprofit Canada",
    "Islamic education charity Canada",
    // EU / UK-targeted
    "Rohingya charity UK",
    "donate Rohingya education Europe",
    "Islamic education charity UK",
    "Muslim charity Europe",
    "Rohingya nonprofit United Kingdom",
    "support Rohingya children Germany",
    "Rohingya education France",
    // Middle East-targeted
    "Rohingya charity Middle East",
    "donate Rohingya education Saudi Arabia",
    "Islamic charity UAE",
    "Muslim education charity Qatar",
    "Zakat Rohingya education",
    "Sadaqah Rohingya children",
    "Sadaqah Jariyah education",
    "صدقة جارية تعليم الروهينجا",
    // Genocide & cause
    "Rohingya genocide education",
    "Myanmar Rohingya crisis",
    "education for refugees",
    "Rohingya community schools",
    "donate education Muslim children",
  ],
  authors: [{ name: "Iqra Society" }],
  creator: "Iqra Society",
  publisher: "Iqra Society",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Iqra Society",
    title: "Iqra Society — Donate to Educate Rohingya Children & Teach the Quran",
    description:
      "A Rohingya-founded non-profit providing Islamic and modern education in Myanmar. Your Sadaqah Jariyah educates children denied schooling for over 200 years. Donate securely via PayPal or card.",
    url: "https://iqrasociety.org",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqra Society — Donate to Educate Rohingya Children & Teach the Quran",
    description:
      "A Rohingya-founded non-profit providing Islamic and modern education in Myanmar. Donate securely from anywhere in the world.",
  },
  alternates: {
    canonical: "https://iqrasociety.org",
    languages: {
      "en-US": "https://iqrasociety.org",
      "en-CA": "https://iqrasociety.org",
      "en-GB": "https://iqrasociety.org",
      "en-AU": "https://iqrasociety.org",
      "ar": "https://iqrasociety.org",
      "fr": "https://iqrasociety.org",
      "de": "https://iqrasociety.org",
    },
  },
  other: {
    "geo.region": "BD",
    "geo.placename": "Cox's Bazar",
    "DC.subject": "Rohingya Education, Islamic Education, Humanitarian Aid",
    "DC.language": "en",
    "revisit-after": "7 days",
    "target": "USA, Canada, United Kingdom, Germany, France, Netherlands, Saudi Arabia, UAE, Qatar, Kuwait, Turkey, Malaysia, Australia",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Iqra Society",
  alternateName: "Iqra Society for Rohingya Education",
  description:
    "A non-profit, community-led organization founded by Rohingya people, working across Myanmar to promote Deen, teach the Noble Quran, and provide quality education for all children. Accepting donations from USA, Canada, Europe, UK, Middle East, and worldwide.",
  url: "https://iqrasociety.org",
  email: "iqrasociety07@gmail.com",
  telephone: "+8801869625767",
  areaServed: [
    "Myanmar", "Bangladesh",
    { "@type": "Country", "name": "United States" },
    { "@type": "Country", "name": "Canada" },
    { "@type": "Country", "name": "United Kingdom" },
    { "@type": "Country", "name": "Germany" },
    { "@type": "Country", "name": "France" },
    { "@type": "Country", "name": "Saudi Arabia" },
    { "@type": "Country", "name": "United Arab Emirates" },
    { "@type": "Country", "name": "Qatar" },
    { "@type": "Country", "name": "Turkey" },
    { "@type": "Country", "name": "Malaysia" },
    { "@type": "Country", "name": "Australia" },
  ],
  knowsAbout: ["Zakat", "Sadaqah", "Sadaqah Jariyah", "Rohingya Education", "Islamic Education", "Quran Education"],
  fundraisingStatus: "active",
  foundingLocation: "Myanmar",
  nonprofitStatus: "Nonprofit501c3",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61585761923472",
    "https://www.instagram.com/iqr.asociety",
  ],
  potentialAction: {
    "@type": "DonateAction",
    target: "https://iqrasociety.org/donate",
    name: "Donate to Iqra Society from USA, Canada, Europe, UK, and Middle East",
    description: "Support Rohingya education with a secure donation via PayPal or credit card. Zakat and Sadaqah Jariyah eligible.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <PayPalProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </PayPalProvider>
      </body>
    </html>
  );
}
