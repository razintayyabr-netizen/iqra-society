import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, GraduationCap, Heart, Shield, Star, Users, Lock, CheckCircle, CreditCard } from 'lucide-react';
import DonateWidget from '@/components/DonateWidget';
import ContactPanel from '@/components/ContactPanel';
import Faq, { type QA } from '@/components/Faq';
import { CAUSES, SITE, donationPath, type CauseId } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Donate by PayPal or Card: Quran Education & Humanitarian Aid',
  description:
    'Donate to Iqra Society securely by PayPal or debit/credit card. Fund Quran education and humanitarian help for communities in need across Myanmar and Bangladesh, including Rohingya refugees. Zakat and Sadaqah welcome.',
  alternates: { canonical: '/donate' },
  openGraph: { images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    title: 'Donate to Iqra Society',
    description: 'Fund Quran education and help communities in need. Donate with PayPal or eligible debit and credit cards.',
    url: '/donate',
  },
};

const impact = [
  { icon: BookOpen, amt: '$5', text: 'Provides Quran learning materials for one child for a month' },
  { icon: Star, amt: '$10', text: 'Supplies notebooks, pens, and textbooks for a student' },
  { icon: GraduationCap, amt: '$25', text: 'Covers a complete school kit with Islamic & modern materials' },
  { icon: Users, amt: '$50', text: "Funds a volunteer teacher's monthly expenses" },
  { icon: Heart, amt: '$100', text: 'Feeds and educates 10 orphaned children for a week' },
  { icon: Shield, amt: '$250', text: 'Establishes a new temporary classroom in a conflict zone' },
];

const faq: QA[] = [
  {
    q: 'How do I donate by card without a PayPal account?',
    a: 'Choose a cause and amount. If PayPal offers the Debit or Credit Card option in your country, use it to pay with an eligible Visa, Mastercard or other supported card. PayPal handles the card details, and guest checkout may be available without a PayPal account.',
  },
  {
    q: 'Where does my money go?',
    a: "The PayPal checkout records the cause you chose with your donation. For questions about who administers funds, contact our team before giving.",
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
            <p className="lead">Help Iqra Society bring Quran education, learning materials and humanitarian support to children and communities in Myanmar and Bangladesh.</p>
            <div className="donation-hero__quote">
              <span className="arabic" lang="ar">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</span>
              <p>“Read in the name of your Lord who created.” <small>Surah Al-‘Alaq 96:1</small></p>
            </div>
            <div className="donation-hero__trust">
              <span><Heart size={18} aria-hidden="true" /> Zakat &amp; Sadaqah</span>
              <span><Lock size={18} aria-hidden="true" /> PayPal checkout</span>
              <span><CreditCard size={18} aria-hidden="true" /> Eligible card payments</span>
            </div>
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
          <div className="donation-impact-grid">
            {impact.map(({ icon: Icon, amt, text }) => (
              <a href={donationPath(cause || "general", amt.slice(1))} className="donation-impact-card" key={amt}>
                <Icon size={23} aria-hidden="true" />
                <strong>{amt}</strong><span>{text}</span>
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
            <p className="lead">PayPal handles checkout and offers payment methods based on the donor's location and eligibility.</p>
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
    </>
  );
}
