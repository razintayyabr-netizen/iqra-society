import type { Metadata, Viewport } from 'next';
import { Amiri, Fraunces, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyDonate from '@/components/StickyDonate';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', axes: ['opsz'] });
const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-amiri', display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05231a',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Iqra Society | Donate for Quran Education & Humanitarian Aid',
    template: '%s | Iqra Society',
  },
  description: SITE.description,
  applicationName: 'Iqra Society',
  keywords: [
    'Iqra Society',
    'Quran education charity',
    'Islamic education charity',
    'humanitarian aid donation',
    'help refugees',
    'Muslim charity',
    'donate to Rohingya refugees',
    'Rohingya charity',
    'Rohingya education',
    'Quran education charity',
    'sponsor Quran class',
    'Quran partnership',
    'donate Quran',
    'Islamic education Myanmar',
    'Rohingya refugees Bangladesh',
    "Cox's Bazar Rohingya camps",
    'Rohingya Arakan',
    'Rakhine Rohingya',
    'Zakat Rohingya',
    'Sadaqah Jariyah education',
    'donate by PayPal',
    'donate by card',
    'Muslim charity',
    'صدقة جارية تعليم الروهينجا',
  ],
  authors: [{ name: 'Iqra Society', url: SITE.url }],
  creator: 'Iqra Society',
  publisher: 'Iqra Society',
  category: 'nonprofit',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
  openGraph: { images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    locale: 'en_US',
    siteName: 'Iqra Society',
    url: SITE.url,
    title: 'Iqra Society | Quran education and humanitarian aid in Myanmar & Bangladesh',
    description: SITE.description,
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Iqra Society | Quran education and humanitarian aid in Myanmar & Bangladesh',
    description: SITE.description,
  },
  formatDetection: { telephone: true, email: true },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'NGO',
      '@id': `${SITE.url}/#organization`,
      name: 'Iqra Society',
      url: SITE.url,
      logo: `${SITE.url}/brand/iqra-logo.webp`,
      description: SITE.description,
      email: SITE.email,
      telephone: SITE.phone,
      foundingLocation: 'Myanmar',
      areaServed: [
        { '@type': 'Country', name: 'Bangladesh' },
        { '@type': 'Country', name: 'Myanmar' },
      ],
      address: [
        { '@type': 'PostalAddress', addressLocality: "Cox's Bazar", addressCountry: 'BD' },
        { '@type': 'PostalAddress', addressLocality: 'Yangon', addressCountry: 'MM' },
      ],
      knowsAbout: ['Quran education', 'Islamic education', 'Humanitarian aid', 'Rohingya refugees', 'Refugee education', 'Zakat', 'Sadaqah Jariyah'],
      sameAs: [SITE.facebook, SITE.instagram],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'donations',
          email: SITE.email,
          telephone: SITE.phone,
          availableLanguage: ['English', 'Bengali', 'Burmese', 'Arabic', 'Urdu'],
        },
        {
          '@type': 'ContactPoint',
          contactType: 'partnerships',
          email: SITE.email,
          telephone: SITE.phone,
        },
      ],
      potentialAction: {
        '@type': 'DonateAction',
        name: 'Donate to Iqra Society',
        description: 'Give by PayPal or debit/credit card to fund Quran education and humanitarian help for communities in need.',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/donate` },
        recipient: { '@id': `${SITE.url}/#organization` },
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: 'Iqra Society',
      publisher: { '@id': `${SITE.url}/#organization` },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${amiri.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <StickyDonate />
        <JsonLd data={orgJsonLd} />
      </body>
    </html>
  );
}
