import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, GraduationCap, MapPin, Search, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Our Programs: Community Schools, Quran Classes, Teacher Training',
  description:
    "Iqra Society programs: Rohingya community schools, inter-community classes, teacher training and emergency education in Cox's Bazar, Yangon and Arakan State.",
  alternates: { canonical: '/programs' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Programs | Iqra Society',
    description: 'Community schools, teacher training and emergency education for Rohingya children.',
    url: '/programs',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Programs | Iqra Society',
    description: 'Community schools, teacher training and emergency education for Rohingya children.',
  },
};

const programs = [
  { icon: BookOpen, title: 'Rohingya Community Schools', description: 'Establishing safe learning spaces within Rohingya villages and displacement camps, ensuring continuous education despite conflict.' },
  { icon: Users, title: 'Inter-Community Classes', description: 'Bringing Rohingya, Rakhine, Bamar, and other children together to foster mutual understanding and break down ethnic barriers.' },
  { icon: GraduationCap, title: 'Teacher Training', description: 'Recruiting and empowering Rohingya teachers, as well as local educators from all backgrounds, providing them with critical pedagogic skills.' },
  { icon: Search, title: 'Emergency Education', description: 'Deploying mobile learning kits and temporary schools during active conflict and displacement surges to minimize learning gaps.' },
];

const places = [
  { name: "Cox's Bazar, Bangladesh", text: "Serving displaced Rohingya children in the world's largest refugee camps." },
  { name: 'Yangon, Myanmar', text: 'Central operations and urban integration programs.' },
  { name: 'Arakan State & Beyond', text: 'Supporting inter-community schools in deeply affected villages.' },
];

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="What we do"
        lead="Programs designed for impact, resilience, and unity, built on the teaching of the Noble Quran alongside modern education."
        crumbs={[{ href: '/programs', label: 'Programs' }]}
      />

      <section className="section">
        <div className="container grid grid--2">
          {programs.map(({ icon: Icon, title, description }) => (
            <article className="card card--hover" key={title}>
              <div className="card__icon"><Icon size={24} aria-hidden="true" /></div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Where we work</span>
            <h2 className="mb-1">Where We Work</h2>
            <p>
              Our operations span across Myanmar and neighboring displacement zones, focusing on the areas of greatest need. Due to security concerns, we maintain low-profile operations in specific conflict zones to protect our staff and students.
            </p>
          </div>
          <ul className="grid">
            {places.map((p) => (
              <li className="card" key={p.name} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <MapPin size={22} style={{ color: 'var(--gold-400)', flex: 'none', marginTop: 4 }} aria-hidden="true" />
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{p.name}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Sponsor a program.</h2>
              <p>Fund a classroom, a teacher or Quran classes. Donate by PayPal or card, or contact us to partner.</p>
            </div>
            <div className="btn-row">
              <Link href="/donate" className="btn btn--gold">Donate now</Link>
              <Link href="/contact" className="btn btn--ghost">Contact us</Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Iqra Society programs',
          itemListElement: programs.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Service', name: p.title, description: p.description, provider: { '@id': `${SITE.url}/#organization` } },
          })),
        }}
      />
    </>
  );
}
