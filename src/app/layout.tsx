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
    default: "Iqra Society | Promoting Deen & Educating Rohingya Children in Myanmar",
    template: "%s | Iqra Society",
  },
  description:
    "Iqra Society is a non-profit founded by Rohingya people, dedicated to promoting Deen, teaching the Noble Quran, and providing quality education to children across Myanmar.",
  keywords: [
    "Rohingya education",
    "Myanmar education",
    "Iqra Society",
    "Rohingya children",
    "Islamic education Myanmar",
    "Quran teaching Rohingya",
    "Rohingya non-profit",
    "donate Rohingya education",
    "community schools Myanmar",
    "Rohingya genocide education",
  ],
  authors: [{ name: "Iqra Society" }],
  creator: "Iqra Society",
  publisher: "Iqra Society",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Iqra Society",
    title: "Iqra Society | Promoting Deen & Educating Rohingya Children",
    description:
      "A Rohingya-founded non-profit working across Myanmar to teach the Noble Quran and provide quality education for all children.",
    url: "https://iqrasociety.org",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqra Society | Promoting Deen & Educating Rohingya Children",
    description:
      "A Rohingya-founded non-profit working across Myanmar to teach the Noble Quran and provide quality education for all children.",
  },
  alternates: {
    canonical: "https://iqrasociety.org",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Iqra Society",
  description:
    "A non-profit, community-led organization founded by Rohingya people, working across Myanmar to promote Deen, teach the Noble Quran, and provide quality education for all children.",
  url: "https://iqrasociety.org",
  email: "iqrasociety07@gmail.com",
  telephone: "+8801869625767",
  areaServed: ["Myanmar", "Bangladesh"],
  foundingLocation: "Myanmar",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61585761923472",
    "https://www.instagram.com/iqr.asociety",
  ],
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
