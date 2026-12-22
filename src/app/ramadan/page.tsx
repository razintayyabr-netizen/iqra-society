import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Moon, ShoppingBasket, Utensils } from 'lucide-react';
import ContactPanel from '@/components/ContactPanel';
import DonateWidget from '@/components/DonateWidget';
import { donationPath } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Ramadan 2027 | Iftar, Food and Quran Education',
  description: 'Help Iqra Society prepare Ramadan support for Rohingya children and families in Myanmar and Bangladesh: Iftar, essential food and Quran learning.',
  alternates: { canonical: '/ramadan' },
  openGraph: { title: 'Ramadan 1448 | Iqra Society', description: 'Share the blessings of Ramadan with families in need. Iftar, food assistance and Quran education.', url: '/ramadan', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }] },
};

const priorities = [
  { icon: Utensils, title: 'Iftar meals', text: 'Help provide nourishing meals for families breaking their fast during Ramadan.' },
  { icon: ShoppingBasket, title: 'Ramadan food packages', text: 'Help families with essential groceries and everyday food needs.' },
  { icon: BookOpen, title: 'Quran education', text: 'Support Quran learning, Mushaf copies, learning materials and teachers beyond Ramadan.' },
];

export default function RamadanPage() {
  return (
    <>
      <section className="donation-hero ramadan-hero">
        <div className="container donation-hero__grid">
          <div className="donation-hero__story">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Ramadan</span></nav>
            <span className="eyebrow"><Moon size={17} aria-hidden="true" /> Ramadan 1448 AH · 2027</span>
            <h1>Share the blessings<br />of <em>Ramadan.</em></h1>
            <p className="lead">Make this Ramadan a time of mercy, nourishment and knowledge for children and families in need in Myanmar and Bangladesh.</p>
            <div className="donation-hero__quote"><span className="arabic" lang="ar">رَمَضَان كَرِيم</span><p>Ramadan Kareem. A month of compassion, generosity and the Quran.</p></div>
            <div className="btn-row">
              <Link href={donationPath('ramadan')} className="btn btn--gold">Ramadan giving <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/quran-partnership" className="btn btn--ghost">Quran partnership</Link>
            </div>
          </div>
          <div className="donation-hero__checkout">
            <DonateWidget defaultCause="ramadan" title="Ramadan support" intro="Choose a gift for the upcoming Ramadan initiative. Contact our team first for a restricted gift or institutional partnership." />
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="ramadan-priorities">
        <div className="container">
          <div className="section-head center"><span className="eyebrow">Our proposed Ramadan priorities</span><h2 id="ramadan-priorities">A meal today. Knowledge for a lifetime.</h2><p className="lead">We are preparing these areas of support for Ramadan. The scope, eligible recipients and delivery arrangements will depend on confirmed resources and local permissions.</p></div>
          <div className="grid grid--3">{priorities.map(({ icon: Icon, title, text }) => <article className="card" key={title}><Icon size={30} aria-hidden="true" style={{color:'var(--emerald-600)',marginBottom:'1rem'}} /><h3>{title}</h3><p>{text}</p></article>)}</div>
          <div className="btn-row" style={{justifyContent:'center',marginTop:'2rem'}}><Link href={donationPath('ramadan')} className="btn btn--gold">Choose a Ramadan gift</Link><Link href={donationPath('quran')} className="btn btn--outline">Fund Quran learning</Link></div>
        </div>
      </section>
      <section className="section section--sand">
        <div className="container split">
          <div><span className="eyebrow">Give with intention</span><h2>Partner in Sadaqah and responsible giving.</h2><p className="lead">For Zakat, Fitrana, a sponsored Iftar or a larger contribution, contact us before payment to agree eligibility, intended use and the appropriate authorised funding route. We will discuss a practical project plan, costing and reporting with our partners.</p><p>For online gifts, payment methods depend on your location and provider eligibility. See our <Link href="/donate-worldwide">worldwide giving guide</Link>.</p></div>
          <ContactPanel title="Plan a Ramadan partnership" subject="Ramadan 1448 partnership inquiry" intro="Mosques, charities, foundations and individuals can discuss project sponsorship, approved giving routes and collaboration with our team." />
        </div>
      </section>
    </>
  );
}
