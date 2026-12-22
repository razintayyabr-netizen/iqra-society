import Link from 'next/link';
import type { Metadata } from 'next';
import { Globe2, HeartHandshake, Info, Lock, Mail, MessageCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import DonateWidget from '@/components/DonateWidget';
import ContactPanel from '@/components/ContactPanel';
import Faq, { type QA } from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { GLOBAL_DONOR_COUNTRIES, SITE, mailto } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Donate Worldwide: India, Pakistan, Bangladesh, Nepal & Afghanistan',
  description:
    'Donate to Iqra Society from anywhere in the world — including India, Pakistan, Bangladesh, Nepal, Afghanistan, the UK, USA, Gulf, Europe, Malaysia, and Indonesia. Pay in USD with PayPal or eligible card, or contact us directly.',
  alternates: { canonical: '/donate-worldwide' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Donate Worldwide | Iqra Society',
    description:
      'Practical guide for donating to Quran education and humanitarian aid from India, Pakistan, Bangladesh, Nepal, Afghanistan, and worldwide.',
    url: '/donate-worldwide',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Donate Worldwide | Iqra Society',
    description:
      'Give online from any country in USD via PayPal or eligible card, or reach our team directly for help.',
  },
};

const faq: QA[] = [
  {
    q: 'Can I donate from India, Pakistan, Bangladesh, Nepal, or Afghanistan?',
    a: `Yes, supporters from around the world can donate online at ${SITE.url}/donate using a PayPal account or an eligible international Visa, Mastercard, or American Express card enabled for USD payments. Because PayPal and cross-border card rules vary by country and bank — especially inside Afghanistan, Pakistan, Nepal, Bangladesh, and India — please email ${SITE.email} or message us on WhatsApp (${SITE.phoneDisplay}) if online checkout is unavailable or declined.`,
  },
  {
    q: 'Where does Iqra Society actually operate?',
    a: "Iqra Society actively runs community schools, Quran classes, teacher training, and emergency education in Bangladesh (Cox's Bazar refugee camps) and Myanmar (Yangon and Arakan State). We welcome donors from every country worldwide. Articles in our newsroom about Afghanistan, Pakistan, India, Nepal, Malaysia, and Indonesia are sourced editorial briefings to raise awareness about children's education across Asia.",
  },
  {
    q: 'My currency is INR, PKR, BDT, NPR, AFN, GBP, EUR, or AED. How does conversion work?',
    a: 'Checkout is charged in US dollars (USD), starting from $1. When you pay with an eligible non-USD card or PayPal balance, PayPal or your bank converts your local currency to USD automatically at their exchange rate.',
  },
  {
    q: 'I want to give Zakat or Sadaqah Jariyah for Quran education from abroad. How do I do that?',
    a: `Select "Quran education" in the donation form and complete your gift by PayPal or card. Afterwards, email ${SITE.email} with your PayPal reference number and note that your gift is Zakat, Sadaqah, or Sadaqah Jariyah (and any dedication name). You can also contact us first to discuss sponsoring a class or teacher.`,
  },
  {
    q: 'Do you support local wallets like UPI, bKash, JazzCash, Easypaisa, or eSewa on this website?',
    a: `No, our website checkout currently processes online donations only through PayPal and eligible debit or credit cards in USD. If those options do not work in your country, message us on WhatsApp (${SITE.phoneDisplay}) or email ${SITE.email} before sending money anywhere.`,
  },
];

export default function DonateWorldwidePage() {
  return (
    <>
      <PageHero
        eyebrow="Global giving guide"
        title="Donate from anywhere in the world."
        lead="Whether you are giving from India, Pakistan, Bangladesh, Nepal, Afghanistan, the Gulf, Europe, North America, Southeast Asia, or anywhere else, this guide explains how to support Quran education and communities in Myanmar and Bangladesh safely."
        crumbs={[
          { href: '/donate', label: 'Donate' },
          { href: '/donate-worldwide', label: 'Worldwide' },
        ]}
      >
        <div className="btn-row">
          <Link href="#donate-form" className="btn btn--gold">Donate online now</Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp {SITE.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="section" id="countries" aria-labelledby="country-guide">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">South Asia &amp; global donors</span>
            <h2 id="country-guide">Guidance by country &amp; region</h2>
            <p className="lead">
              Online gifts are processed securely in US dollars (USD) through PayPal or eligible international debit and credit cards. Availability depends on PayPal and your bank.
            </p>
          </div>
          <div className="grid grid--3">
            {GLOBAL_DONOR_COUNTRIES.map((item) => (
              <article className="card country-card" id={item.id} key={item.id}>
                <div className="country-card__top">
                  <h3>{item.country}</h3>
                  <span className="pill">{item.currency}</span>
                </div>
                <p>{item.note}</p>
                {item.nativeLabel && item.nativeNote && (
                  <div className="country-card__native" lang={item.lang} dir={item.dir}>
                    <strong>{item.nativeLabel}</strong>
                    <span>{item.nativeNote}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="donate-worldwide-note">
            <Info size={16} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-3px', marginRight: '0.4rem' }} />
            <strong>Transparency note:</strong> Iqra Society actively runs programs in Bangladesh (Cox&apos;s Bazar) and Myanmar (Yangon and Arakan State). We welcome donors from Afghanistan, Pakistan, India, Bangladesh, Nepal, and worldwide, and our newsroom publishes sourced educational awareness briefings across Asia.
          </p>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="give-online">
        <div className="container split split--top">
          <div>
            <span className="eyebrow">Give today</span>
            <h2 id="give-online" className="mb-1">Make an international donation</h2>
            <p className="lead">
              Pick a cause — Quran education, Rohingya refugees in Bangladesh, communities in Myanmar, or where it is needed most — and complete checkout in USD.
            </p>
            <ul className="checks mt-2">
              <li><Lock size={18} aria-hidden="true" /> Secured by PayPal checkout</li>
              <li><Globe2 size={18} aria-hidden="true" /> Automatic currency conversion by PayPal or your bank</li>
              <li><HeartHandshake size={18} aria-hidden="true" /> Zakat &amp; Sadaqah Jariyah welcome</li>
            </ul>
            <div className="btn-row mt-2">
              <a href={mailto('International donation enquiry')} className="btn btn--ghost">
                <Mail size={18} aria-hidden="true" /> {SITE.email}
              </a>
            </div>
          </div>
          <DonateWidget title="Donate from any country" intro="Choose a cause and USD amount, then pay by PayPal or eligible card." />
        </div>
      </section>

      <section className="section" aria-labelledby="regional-reading">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Regional education context</span>
            <h2 id="regional-reading">Read our sourced briefings across South Asia</h2>
            <p className="lead">We share public UN, UNESCO, and UNICEF education briefings alongside stories from our own classrooms.</p>
          </div>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link href="/newsroom/afghanistan-protecting-childrens-learning" className="btn btn--outline">Afghanistan</Link>
            <Link href="/newsroom/pakistan-children-out-of-school" className="btn btn--outline">Pakistan</Link>
            <Link href="/newsroom/india-foundational-learning-school-retention" className="btn btn--outline">India</Link>
            <Link href="/newsroom/bangladesh-climate-disruptions-learning-poverty" className="btn btn--outline">Bangladesh</Link>
            <Link href="/newsroom/nepal-closing-education-equity-gaps" className="btn btn--outline">Nepal</Link>
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="worldwide-faq">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Questions</span>
            <h2 id="worldwide-faq">Worldwide Donation FAQ</h2>
          </div>
          <Faq items={faq} />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Need help paying?</span>
            <h2 className="mb-1">Talk directly with our team.</h2>
            <p className="lead">If PayPal or your bank blocks an international USD payment, or if you want to coordinate a larger gift or mosque appeal, contact us first.</p>
          </div>
          <ContactPanel subject="Worldwide donation enquiry" />
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Donate Worldwide | Iqra Society',
          url: `${SITE.url}/donate-worldwide`,
          description:
            'Worldwide donation guide for supporters in India, Pakistan, Bangladesh, Nepal, Afghanistan, and globally.',
          about: { '@id': `${SITE.url}/#organization` },
          potentialAction: {
            '@type': 'DonateAction',
            name: 'Donate to Iqra Society from any country',
            target: `${SITE.url}/donate`,
            recipient: { '@id': `${SITE.url}/#organization` },
          },
        }}
      />
    </>
  );
}
