import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, GraduationCap, Heart, Shield, Star, Users, Lock, CheckCircle, CreditCard, Globe2 } from 'lucide-react';
import DonateWidget from '@/components/DonateWidget';
import ContactPanel from '@/components/ContactPanel';
import Faq, { type QA } from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { CAUSES, DONATION_IMPACT, SITE, donationPath, type CauseId } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Donate by PayPal or Card: Quran Education & Humanitarian Aid',
  description:
    'Donate to Iqra Society securely worldwide by PayPal or debit/credit card. Fund Quran education and humanitarian help in Myanmar and Bangladesh, including Rohingya refugees. Donors welcome from India, Pakistan, Bangladesh, Nepal, Afghanistan, and globally. Zakat and Sadaqah welcome.',
  alternates: { canonical: '/donate' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Donate to Iqra Society',
    description: 'Fund Quran education and help communities in need worldwide with PayPal or eligible debit and credit cards.',
    url: '/donate',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Donate to Iqra Society | Worldwide Quran & Humanitarian Aid',
    description: 'Give by PayPal or eligible debit/credit card in USD. Zakat & Sadaqah welcome.',
  },
};

const IMPACT_ICONS = [BookOpen, Star, GraduationCap, Users, Heart, Shield];
const impact = DONATION_IMPACT.map((item, idx) => ({
  icon: IMPACT_ICONS[idx] || Heart,
  amt: `$${item.amount}`,
  text: item.text,
}));

const faq: QA[] = [
  {
    q: 'How do I donate by card without a PayPal account?',
    a: 'Choose a cause and amount. If PayPal offers the Debit or Credit Card option in your country, use it to pay with an eligible Visa, Mastercard or other supported card. PayPal handles the card details, and guest checkout may be available without a PayPal account.',
  },
  {
    q: 'Can I donate from India, Pakistan, Bangladesh, Nepal, or Afghanistan?',
    a: `Yes, supporters from around the world — including India, Pakistan, Bangladesh, Nepal, and Afghanistan — can donate online in USD where PayPal or international debit/credit card checkout is enabled. If PayPal or cross-border card payment is unavailable in your country, email ${SITE.email} or message us on WhatsApp (${SITE.phoneDisplay}) for direct help. See our worldwide guide at ${SITE.url}/donate-worldwide.`,
  },
  {
    q: 'Can I donate from the UK, USA, Canada, Europe, Gulf, Malaysia, Indonesia, or Australia?',
    a: 'Yes. Online donations are charged in US dollars (USD), and PayPal or your bank converts GBP, EUR, CAD, AED, SAR, MYR, IDR, AUD, and other currencies automatically at their rate.',
  },
  {
    q: 'Where does my money go?',
    a: "The PayPal checkout records the cause you chose with your donation. Iqra Society's active programs are in Bangladesh (Cox's Bazar refugee camps) and Myanmar (Yangon and Arakan State). For questions about who administers funds, contact our team before giving.",
  },
  {
    q: 'Does Iqra Society run programs in India, Pakistan, Nepal, or Afghanistan?',
    a: "No. Our active community schools and Quran education programs operate in Bangladesh and Myanmar. We welcome donors worldwide, and our newsroom publishes sourced UN/UNICEF/UNESCO educational awareness briefings across Asia.",
  },
  {
    q: 'Will I get a receipt?',
    a: 'PayPal sends a payment receipt when your donation completes. Keep the reference number. Contact us if you need additional documentation.',
  },
  {
    q: 'Which currency is used?',
    a: 'Donations are taken in US dollars. If your card is in another currency, PayPal or your bank converts it at their rate.',
  },
  {
    q: 'Can I give Zakat or Sadaqah?',
    a: 'Yes, Zakat and Sadaqah are welcome. If you want your gift used in a specific way, email us after donating with your PayPal reference and your intention.',
  },
  {
    q: 'Is my donation tax-deductible?',
    a: 'That depends on the rules in your country. Please email us before giving if you need a tax receipt, and we will tell you honestly what we can provide.',
  },
  {
    q: 'I want to give a large amount, partner, or pay another way. Who do I contact?',
    a: `Email ${SITE.email} or call/WhatsApp ${SITE.phoneDisplay}. We will talk with you directly about partnerships, Quran projects, larger gifts and other ways to give.`,
  },
];

export default function DonatePage({ searchParams }: { searchParams: { cause?: string; amount?: string } }) {
  const requested = searchParams?.cause as CauseId | undefined;
  const cause = CAUSES.some((c) => c.id === requested) ? requested : 'general';

  return (
    <>
      <section className="donation-hero">
        <div className="container donation-hero__grid">
          <div className="donation-hero__story">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Donate</span></nav>
            <span className="eyebrow">Give with purpose</span>
            <h1>Give knowledge.<br />Give <em>hope.</em></h1>
            <p className="lead">Help Iqra Society bring Quran education, learning materials and humanitarian support to children and communities in Myanmar and Bangladesh. Explore our <Link href="/ramadan">Ramadan initiative</Link> for Iftar and food support.</p>
            <div className="donation-hero__quote">
              <span className="arabic" lang="ar">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</span>
              <p>“Read in the name of your Lord who created.” <small>Surah Al-‘Alaq 96:1</small></p>
            </div>
            <div className="donation-hero__trust">
              <span><Heart size={18} aria-hidden="true" /> Zakat &amp; Sadaqah</span>
              <span><Lock size={18} aria-hidden="true" /> PayPal checkout</span>
              <span><CreditCard size={18} aria-hidden="true" /> Eligible card payments</span>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
              <Link href="/donate-worldwide" style={{ color: 'var(--gold-400)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Globe2 size={16} aria-hidden="true" /> Donating from India, Pakistan, Bangladesh, Nepal, Afghanistan, or abroad? Read our worldwide guide →
              </Link>
            </p>
          </div>
          <div className="donation-hero__checkout">
            <DonateWidget defaultCause={cause} defaultAmount={searchParams?.amount} title="Make a donation" />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Your gift, their future</span>
            <h2>Every gift has a purpose.</h2>
            <p className="lead">Support learning materials, classroom needs, teachers and community aid. Choose any amount that works for you.</p>
          </div>
          {cause === "ramadan" && <div className="ramadan-donate-note"><h3>Ramadan giving</h3><p>Support our proposed Iftar and food assistance initiative. For specific restrictions, Zakat eligibility or institutional gifts, contact our team before giving. <Link href="/ramadan">Explore the Ramadan campaign →</Link></p></div>}
          <div className="donation-impact-grid">
            {impact.map(({ icon: Icon, amt, text }) => (
              <a href={donationPath(cause || "general", amt.slice(1))} className="donation-impact-card" key={amt}>
                <Icon size={23} aria-hidden="true" />
                <strong>{amt}</strong><span>{cause === "ramadan" ? "Contribute towards planned Ramadan food and Iftar support" : text}</span>
                <span className="donation-impact-card__cta">Choose {amt} <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
          <div className="donation-values">
            <span><CheckCircle size={18} aria-hidden="true" /> Quran and education</span>
            <span><CheckCircle size={18} aria-hidden="true" /> Community-led work</span>
            <span><CheckCircle size={18} aria-hidden="true" /> Support for families</span>
            <Link href="/newsroom">Explore our updates →</Link>
          </div>
        </div>
      </section>

      <section className="section section--sand" id="how-it-works" aria-labelledby="how">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How payment works</span>
            <h2 id="how">From your card to a classroom.</h2>
            <p className="lead">PayPal handles checkout and offers payment methods based on the donor&apos;s location and eligibility.</p>
          </div>
          <ol className="steps">
            <li className="step"><h3>Choose</h3><p>Pick a cause and an amount on this page. You can type any amount from $1.</p></li>
            <li className="step"><h3>Pay</h3><p>Choose PayPal, or Debit or Credit Card when shown. PayPal handles the payment details.</p></li>
            <li className="step"><h3>Receipt</h3><p>Once PayPal confirms the payment, keep the receipt and reference number for your records.</p></li>
            <li className="step"><h3>Delivered</h3><p>Your chosen cause is recorded with your gift. Get in touch with our team if you have questions about how funds are administered.</p></li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="faq">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Questions</span>
            <h2 id="faq">Donation FAQ</h2>
          </div>
          <Faq items={faq} />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split">
          <div>
            <span className="eyebrow">Prefer to talk first?</span>
            <h2 className="mb-1">We are here for donors and partners.</h2>
            <p className="lead">For Quran partnerships, larger gifts, Zakat questions or other ways to give, contact our team directly.</p>
          </div>
          <ContactPanel subject="Donation enquiry" />
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
                { '@type': 'ListItem', position: 2, name: 'Donate', item: `${SITE.url}/donate` },
              ],
            },
            {
              '@type': 'DonateAction',
              name: 'Donate to Iqra Society',
              description: 'Give worldwide in USD by PayPal or eligible debit/credit card to fund Quran education and humanitarian help in Myanmar and Bangladesh.',
              target: `${SITE.url}/donate`,
              recipient: { '@id': `${SITE.url}/#organization` },
            },
            {
              '@type': 'ItemList',
              name: 'Iqra Society donation causes',
              itemListElement: CAUSES.map((c, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: c.label,
                description: c.description,
                url: `${SITE.url}${donationPath(c.id)}`,
              })),
            },
          ],
        }}
      />
    </>
  );
}
