import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, GraduationCap, Heart, Shield, Star, Users } from 'lucide-react';
import DonateWidget from '@/components/DonateWidget';
import ContactPanel from '@/components/ContactPanel';
import PageHero from '@/components/PageHero';
import Faq, { type QA } from '@/components/Faq';
import { CAUSES, SITE, type CauseId } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Donate by PayPal or Card: Quran Education & Humanitarian Aid',
  description:
    'Donate to Iqra Society securely by PayPal or debit/credit card. Fund Quran education and humanitarian help for communities in need across Myanmar and Bangladesh, including Rohingya refugees. Zakat and Sadaqah welcome.',
  alternates: { canonical: '/donate' },
  openGraph: {
    title: 'Donate to Iqra Society',
    description: 'Fund Quran education and help communities in need. Secure PayPal and card payments from any country.',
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
    a: 'Choose a cause and amount, then press the "Debit or Credit Card" button under the PayPal button. PayPal processes the card for us, so you do not need a PayPal account and Iqra Society never sees your card number.',
  },
  {
    q: 'Where does my money go?',
    a: "Your payment goes to Iqra Society's PayPal account, tagged with the cause you chose (Quran education, refugees in Bangladesh, communities in Myanmar, or where most needed). Our team then directs it to that work.",
  },
  {
    q: 'Will I get a receipt?',
    a: 'Yes. PayPal emails you a receipt as soon as the payment goes through. If you need a letter for a larger gift, email us with your PayPal reference.',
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
      <PageHero
        eyebrow="Donate"
        title="Change a child's life today."
        lead="“Whoever teaches a verse of the Book of Allah, he will be rewarded for every time it is recited.” Give securely by PayPal or card, from anywhere in the world."
        crumbs={[{ href: '/donate', label: 'Donate' }]}
      />

      <section className="section">
        <div className="container split split--top">
          <div>
            <span className="eyebrow">Your impact</span>
            <h2 className="mb-1">What your gift can do</h2>
            <p className="mb-2">
              Since 1784, the Rohingya people have been denied access to education. Your donation directly fights against over two centuries of oppression by placing the Quran and knowledge in the hands of those who need it most.
            </p>
            <div className="impact-list">
              {impact.map(({ amt, text }) => (
                <div className="impact-item" key={amt}>
                  <strong>{amt}</strong>
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <h3 className="mt-3 mb-1">Why donate to Iqra Society?</h3>
            <ul className="checks">
              <li><Heart size={18} aria-hidden="true" /><span><strong>Deen first</strong>: we teach the Noble Quran alongside worldly education.</span></li>
              <li><Users size={18} aria-hidden="true" /><span><strong>Community led</strong>: founded and operated by Rohingya people themselves.</span></li>
              <li><Shield size={18} aria-hidden="true" /><span><strong>Direct</strong>: we have no overhead offices, so your gift reaches the ground.</span></li>
              <li><BookOpen size={18} aria-hidden="true" /><span><strong>Transparent</strong>: regular updates in our <Link href="/newsroom">newsroom</Link> and on social media.</span></li>
            </ul>
          </div>
          <div className="sticky order-first-sm">
            <DonateWidget defaultCause={cause} defaultAmount={searchParams?.amount} title="Donate in a minute" />
          </div>
        </div>
      </section>

      <section className="section section--sand" id="how-it-works" aria-labelledby="how">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How payment works</span>
            <h2 id="how">From your card to a classroom.</h2>
            <p className="lead">We use PayPal&apos;s secure checkout so you can pay by PayPal balance or any major debit or credit card.</p>
          </div>
          <ol className="steps">
            <li className="step"><h3>Choose</h3><p>Pick a cause and an amount on this page. You can type any amount from $1.</p></li>
            <li className="step"><h3>Pay</h3><p>Press PayPal to log in, or &ldquo;Debit or Credit Card&rdquo; to pay as a guest. PayPal handles your card, not us.</p></li>
            <li className="step"><h3>Receipt</h3><p>PayPal emails your receipt and shows a reference number on this page. Keep it in case you need to contact us.</p></li>
            <li className="step"><h3>Delivered</h3><p>The money reaches Iqra Society&apos;s PayPal account with your chosen cause, and our team puts it to work.</p></li>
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
