import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, Check, Mail, MessageCircle, Stethoscope, Tent, Utensils, Wallet } from 'lucide-react';
import PageHero from '@/components/PageHero';
import NeedsGrid from '@/components/NeedsGrid';
import ContactPanel from '@/components/ContactPanel';
import DonateWidget from '@/components/DonateWidget';
import Faq, { type QA } from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { BANGLADESH_NEEDS, MYANMAR_NEEDS, NEEDS_CHECKED, SOURCES } from '@/lib/needs';
import { SITE, mailto } from '@/lib/site';

export const metadata: Metadata = {
  title: "Help Rohingya Refugees in Bangladesh & Myanmar: What They Need Now",
  description:
    "What Rohingya refugees are missing in the Cox's Bazar camps and inside Arakan State, Myanmar, using the latest UN figures, and how to donate or contact Iqra Society to help.",
  alternates: { canonical: '/rohingya-refugees' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'article',
    title: 'What Rohingya refugees need now',
    description: "Education, food, income and safety are all in short supply for Rohingya in Bangladesh and Myanmar. See the facts and help.",
    url: '/rohingya-refugees',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Help Rohingya Refugees in Bangladesh & Myanmar | Iqra Society',
    description: "Sourced UN figures on what Rohingya families need now, and how to donate from anywhere in the world.",
  },
};

const gaps = [
  { icon: BookOpen, title: 'Education', text: 'Over 190,000 children in the Bangladesh camps lost access to learning in 2025, and Rohingya youth in Myanmar are largely shut out of recognised schooling. This is the gap Iqra Society exists to fill.' },
  { icon: Utensils, title: 'Food', text: 'More than a third of households are food insecure on both sides of the border, and child malnutrition in northern Arakan has reached critical levels.' },
  { icon: Wallet, title: 'A way to earn', text: 'In the camps, 35% of households reported no income in 2025. Without the right to work, families rely on aid that keeps shrinking.' },
  { icon: Stethoscope, title: 'Health care', text: 'The UN describes the health system in Arakan State as having largely collapsed, with shortages of medicines and staff.' },
  { icon: Tent, title: 'Safety and freedom', text: 'Rohingya in Myanmar face movement restrictions, forced recruitment, arrest and extortion, and most remain stateless.' },
];

const faq: QA[] = [
  { q: 'How can I donate to Rohingya refugees?', a: 'Use the donation form on this page. Choose "Rohingya refugees in Bangladesh" or "Communities in Myanmar" and pay by PayPal or any debit or credit card. PayPal emails your receipt straight away.' },
  { q: 'How do I contact Iqra Society about helping Rohingya refugees?', a: `Email ${SITE.email}, or call or WhatsApp ${SITE.phoneDisplay}. Our website is iqrasociety.in. We reply personally to donors, organisations and volunteers.` },
  { q: 'Where do Rohingya refugees live?', a: "Over one million Rohingya refugees live in the camps of Cox's Bazar, Bangladesh, with around 30,000 more on Bhasan Char island. Inside Myanmar, about 225,000 Rohingya live in confined camps in Arakan State, according to the UN." },
  { q: 'Why does Iqra Society focus on education?', a: 'Rohingya children have been denied schooling for generations. Education, grounded in faith, gives them dignity, skills and hope. It is also one of the first services cut when aid funding falls.' },
];

export default function RohingyaRefugeesPage() {
  return (
    <>
      <PageHero
        eyebrow="Rohingya refugees"
        title="What Rohingya refugees are missing, and how you can help."
        lead="Rohingya families in Bangladesh and Myanmar face shrinking aid, closed classrooms and growing hunger. Here are the facts from the United Nations, and the ways you can reach them through Iqra Society."
        crumbs={[{ href: '/rohingya-refugees', label: 'Rohingya refugees' }]}
      >
        <div className="btn-row">
          <Link href="#give" className="btn btn--gold">Donate for refugees</Link>
          <a href={mailto('Helping Rohingya refugees')} className="btn btn--ghost"><Mail size={18} aria-hidden="true" /> {SITE.email}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="bd">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Bangladesh</span>
            <h2 id="bd">In the camps of Cox&apos;s Bazar and Bhasan Char</h2>
            <p className="lead">
              Bangladesh hosts the largest Rohingya refugee population in the world. New families keep arriving from Myanmar, while the money available to support them has fallen sharply.
            </p>
          </div>
          <NeedsGrid needs={BANGLADESH_NEEDS} />
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="mm">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Myanmar</span>
            <h2 id="mm">Inside Arakan State</h2>
            <p className="lead">
              Rohingya who remain in their homeland live under conflict, blockades and severe restrictions. Most are still denied citizenship, and help struggles to reach them.
            </p>
          </div>
          <NeedsGrid needs={MYANMAR_NEEDS} />
        </div>
      </section>

      <section className="section" aria-labelledby="gaps">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">The biggest gaps</span>
            <h2 id="gaps">What is really missing</h2>
          </div>
          <div className="grid grid--3">
            {gaps.map(({ icon: Icon, title, text }) => (
              <div className="card" key={title}>
                <div className="card__icon"><Icon size={24} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            <div className="card" style={{ background: 'var(--emerald-900)', borderColor: 'var(--emerald-900)' }}>
              <h3 style={{ color: 'var(--white)' }}>Where Iqra Society helps</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                We run community schools and Quran classes for Rohingya children, train teachers, and keep learning going during displacement.
              </p>
              <Link href="/programs" className="card__more" style={{ color: 'var(--gold-400)' }}>See our programs →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="give" aria-labelledby="give-h">
        <div className="container split split--top">
          <div>
            <span className="eyebrow">Help now</span>
            <h2 id="give-h" className="mb-1">Give to Rohingya refugees</h2>
            <p className="lead">Choose Bangladesh or Myanmar, pick an amount, and pay by PayPal or card. For larger gifts or partnerships, contact us directly.</p>
            <ul className="checks mt-2">
              <li><Check size={18} aria-hidden="true" /> Email: <a href={mailto('Helping Rohingya refugees')} style={{ color: 'var(--gold-400)' }}>{SITE.email}</a></li>
              <li><Check size={18} aria-hidden="true" /> Phone / WhatsApp: <a href={`tel:${SITE.phone}`} style={{ color: 'var(--gold-400)' }}>{SITE.phoneDisplay}</a></li>
              <li><Check size={18} aria-hidden="true" /> Website: <a href={SITE.url} style={{ color: 'var(--gold-400)' }}>iqrasociety.in</a></li>
            </ul>
          </div>
          <DonateWidget defaultCause="bangladesh" title="Donate for Rohingya refugees" />
        </div>
      </section>

      <section className="section" aria-labelledby="faq">
        <div className="container">
          <div className="section-head center"><h2 id="faq">Questions about helping Rohingya refugees</h2></div>
          <Faq items={faq} />
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="src">
        <div className="container split split--top">
          <div>
            <h2 id="src" className="mb-1" style={{ fontSize: '1.6rem' }}>Sources</h2>
            <p className="small mb-2">All figures are taken from the public UN documents below and were checked in {NEEDS_CHECKED}. We update them when new data is published.</p>
            <ol className="sources">
              {Object.values(SOURCES).map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>. {s.publisher}, {s.date}.
                </li>
              ))}
            </ol>
          </div>
          <ContactPanel title="Organisations and journalists" intro="Want to work with us or learn more about our work with Rohingya communities? Contact our team." subject="Rohingya refugees: partnership or media enquiry" />
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'What Rohingya refugees are missing, and how you can help',
          image: `${SITE.url}/opengraph-image.jpg`,
          dateModified: '2026-12-01',
          url: `${SITE.url}/rohingya-refugees`,
          mainEntityOfPage: `${SITE.url}/rohingya-refugees`,
          author: { '@id': `${SITE.url}/#organization` },
          publisher: { '@id': `${SITE.url}/#organization` },
          about: ['Rohingya refugees', "Cox's Bazar", 'Arakan State', 'Refugee education'],
          citation: Object.values(SOURCES).map((s) => s.url),
        }}
      />
    </>
  );
}
