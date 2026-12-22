import Link from 'next/link';
import type { Metadata } from 'next';
import { BookHeart, BookOpen, Building2, Check, GraduationCap, HeartHandshake, Mail, MessageCircle, School, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactPanel from '@/components/ContactPanel';
import DonateWidget from '@/components/DonateWidget';
import Faq, { type QA } from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { SITE, mailto } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Quran Partnership: Sponsor Quran Education for Children in Need',
  description:
    'Partner with Iqra Society to sponsor Quran classes, teachers, copies of the Mushaf and learning spaces for children in need, including Rohingya children. Contact us by email, phone or WhatsApp, or donate by PayPal or card.',
  alternates: { canonical: '/quran-partnership' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Quran Partnership with Iqra Society',
    description: 'Sponsor Quran learning for children in need: Sadaqah Jariyah that is recited for years.',
    url: '/quran-partnership',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Quran Partnership | Iqra Society',
    description: 'Sponsor Quran classes, teachers, and Mushaf copies for children in need.',
  },
};

const ways = [
  { icon: BookOpen, title: 'Sponsor a Quran class', text: 'Fund a class of children learning to read and recite the Quran with a trained teacher.' },
  { icon: GraduationCap, title: 'Support a Quran teacher', text: 'Help cover a teacher’s monthly expenses so they can keep teaching in the camps and villages.' },
  { icon: BookHeart, title: 'Give copies of the Mushaf', text: 'Provide Qurans, Qaida books and learning materials for children who have none.' },
  { icon: School, title: 'Open a learning space', text: 'Help set up a safe space where children can learn the Quran alongside reading and writing.' },
  { icon: Users, title: 'Hifz and Tajweed support', text: 'Support students who are memorising the Quran or improving their recitation.' },
  { icon: Building2, title: 'Institutional partnership', text: 'Mosques, madrasas, schools, foundations and businesses can run a joint project or appeal with us.' },
];

const who = ['Mosques and Islamic centres', 'Madrasas and Islamic schools', 'Charitable foundations and trusts', 'Businesses giving Zakat or Sadaqah', 'Families giving Sadaqah Jariyah for a loved one', 'Student and community groups'];

const faq: QA[] = [
  { q: 'How do I start a Quran partnership?', a: `Email ${SITE.email} or call/WhatsApp ${SITE.phoneDisplay} and tell us what you would like to support. We will reply with options, what each one involves, and how we will report back to you.` },
  { q: 'Can I donate for Quran education without a partnership?', a: 'Yes. Use the form on this page with "Quran education" selected, and pay by PayPal or any debit or credit card.' },
  { q: 'Can I dedicate a gift as Sadaqah Jariyah for someone?', a: 'Yes. Donate, then email us your PayPal reference and the name you want the gift dedicated to.' },
  { q: 'Will I hear how the project is going?', a: 'Partners receive updates directly from our team, and we share general updates in our newsroom and on social media.' },
];

export default function QuranPartnershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Quran partnership"
        title="Partner with us to teach the Quran to every child who needs it."
        lead="For many children, including Rohingya children in the camps, a Quran class is the only learning they have. Sponsor a class, a teacher or a learning space, and share in the reward every time a verse is recited."
        crumbs={[{ href: '/quran-partnership', label: 'Quran partnership' }]}
      >
        <div className="btn-row">
          <a href={mailto('Quran partnership with Iqra Society')} className="btn btn--gold"><Mail size={18} aria-hidden="true" /> Email us to partner</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><MessageCircle size={18} aria-hidden="true" /> WhatsApp {SITE.phoneDisplay}</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Ways to partner</span>
            <h2>Build something that is recited for years.</h2>
            <p className="lead">Tell us what you would like to support. We will shape a project around your goals and keep you updated.</p>
          </div>
          <div className="grid grid--3">
            {ways.map(({ icon: Icon, title, text }) => (
              <div className="card card--hover" key={title}>
                <div className="card__icon"><Icon size={24} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Who partners with us</span>
            <h2 className="mb-1">Anyone who wants the Quran to reach children in need.</h2>
            <ul className="checks mt-2">
              {who.map((w) => (
                <li key={w}><Check size={18} aria-hidden="true" /> {w}</li>
              ))}
            </ul>
            <blockquote className="quote mt-3" style={{ margin: '2.5rem 0 0', fontSize: '1.4rem' }}>
              &ldquo;The best among you are those who learn the Quran and teach it.&rdquo;
              <cite className="quote-cite">Prophet Muhammad ﷺ, Sahih al-Bukhari</cite>
            </blockquote>
          </div>
          <ContactPanel
            title="Contact us about a Quran partnership"
            intro="Write, call or WhatsApp. A member of our team will reply personally."
            subject="Quran partnership with Iqra Society"
          />
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <span className="eyebrow">Give now</span>
            <h2 className="mb-1">Donate for Quran education</h2>
            <p className="lead">Prefer to give straight away? Your donation is tagged for Quran education. Pay by PayPal or any debit or credit card.</p>
            <ul className="checks mt-2">
              <li><HeartHandshake size={18} aria-hidden="true" /> Zakat and Sadaqah welcome</li>
              <li><Check size={18} aria-hidden="true" /> Instant PayPal receipt by email</li>
              <li><Check size={18} aria-hidden="true" /> No PayPal account needed to pay by card</li>
            </ul>
            <p className="mt-2"><Link href="/donate#how-it-works">How donations work</Link></p>
          </div>
          <DonateWidget defaultCause="quran" title="Donate for Quran education" />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head center"><h2>Quran partnership FAQ</h2></div>
          <Faq items={faq} />
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Quran Partnership with Iqra Society',
          url: `${SITE.url}/quran-partnership`,
          about: { '@id': `${SITE.url}/#organization` },
          potentialAction: { '@type': 'DonateAction', target: `${SITE.url}/donate/quran`, recipient: { '@id': `${SITE.url}/#organization` } },
        }}
      />
    </>
  );
}
