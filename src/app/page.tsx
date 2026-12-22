import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight, BookOpen, Check, Globe2, GraduationCap, HeartHandshake, Lock, School, Search, Users,
} from 'lucide-react';
import DonateWidget from '@/components/DonateWidget';
import ContactPanel from '@/components/ContactPanel';
import NeedsGrid from '@/components/NeedsGrid';
import { BANGLADESH_NEEDS, MYANMAR_NEEDS } from '@/lib/needs';
import { blogPosts } from '@/lib/blog-data';
import { SITE, mailto } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Iqra Society | Donate for Quran Education & Humanitarian Aid' },
  description:
    'Fund Quran classes, schooling and humanitarian help for communities in need across Myanmar and Bangladesh, including Rohingya. Donate worldwide by PayPal or card — including from India, Pakistan, Bangladesh, Nepal, and Afghanistan — or partner with Iqra Society.',
  alternates: { canonical: '/' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    url: '/',
    title: 'Iqra Society | Donate for Quran Education & Humanitarian Aid',
    description:
      'Fund Quran classes, schooling and humanitarian help in Myanmar and Bangladesh. Donate worldwide by PayPal or card, or partner with Iqra Society.',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Iqra Society | Donate for Quran Education & Humanitarian Aid',
    description:
      'Fund Quran classes, schooling and humanitarian help in Myanmar and Bangladesh. Donate worldwide by PayPal or card.',
  },
};

const programs = [
  { icon: BookOpen, title: 'Rohingya Community Schools', text: 'Safe learning spaces in Rohingya villages and displacement camps, so education continues despite conflict.' },
  { icon: Users, title: 'Inter-Community Classes', text: 'Bringing children of different communities together to build understanding and break down barriers.' },
  { icon: GraduationCap, title: 'Teacher Training', text: 'Recruiting and training Rohingya teachers and local educators with the skills to teach well.' },
  { icon: Search, title: 'Emergency Education', text: 'Mobile learning kits and temporary schools during conflict and displacement, so children do not fall behind.' },
];

export default function Home() {
  const needs = [BANGLADESH_NEEDS[1], BANGLADESH_NEEDS[2], MYANMAR_NEEDS[0]];
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="eyebrow fade-up">Quran · Education · Humanitarian aid · Myanmar &amp; Bangladesh</span>
            <p className="hero__ayah fade-up" lang="ar">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</p>
            <p className="hero__ayah-tr fade-up">&ldquo;Read in the name of your Lord who created.&rdquo; Surah Al-&lsquo;Alaq 96:1</p>
            <h1 className="fade-up d1">
              Teach a child to <em>read</em>.<br />Light a whole generation.
            </h1>
            <p className="lead fade-up d2">
              Iqra Society teaches the Noble Quran and brings education and humanitarian help to communities in need across Myanmar and Bangladesh, from Rohingya children
              in the refugee camps to families of every background inside Myanmar. Your gift keeps a classroom open.
            </p>
            <div className="btn-row fade-up d3">
              <Link href="/donate" className="btn btn--gold">Donate now <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/quran-partnership" className="btn btn--ghost">Partner on Quran education</Link>
            </div>
            <div className="hero__trust">
              <span><Lock size={15} aria-hidden="true" /> Secure PayPal &amp; card payments</span>
              <span><HeartHandshake size={15} aria-hidden="true" /> Zakat &amp; Sadaqah welcome</span>
              <span><Globe2 size={15} aria-hidden="true" /> Give from any country</span>
            </div>
          </div>
          <div className="fade-up d2">
            <DonateWidget title="Give today" intro="Pick a cause and amount, then pay by PayPal or card. It takes a minute." />
          </div>
        </div>
      </section>

      <section className="ramadan-banner" aria-label="Ramadan giving">
        <div className="container ramadan-banner__inner"><div><span>RAMADAN 1448 AH · 2027</span><h2>Make Ramadan a month of mercy.</h2><p>Explore our upcoming Iftar, food assistance and Quran education initiative.</p></div><Link href="/ramadan" className="btn btn--gold">Explore Ramadan <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className="stats" aria-label="Our reach">
            <div className="stat"><div className="stat__num">5,000+</div><div className="stat__label">Children reached</div></div>
            <div className="stat"><div className="stat__num">50+</div><div className="stat__label">Community schools</div></div>
            <div className="stat"><div className="stat__num">6</div><div className="stat__label">Regions served</div></div>
            <div className="stat"><div className="stat__num">2</div><div className="stat__label">Countries: Bangladesh &amp; Myanmar</div></div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ways-to-help">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Two ways to change a life</span>
            <h2 id="ways-to-help">Fund the Quran. Stand with people in need.</h2>
            <p className="lead">Choose where your support goes. Every route reaches our team directly, and you can always write to us first.</p>
          </div>
          <div className="grid grid--2">
            <article className="cause cause--quran">
              <span className="cause__tag">Quran partnership</span>
              <h3>Sponsor Quran learning for children who need it</h3>
              <p>For mosques, madrasas, foundations, businesses and families who want to build something lasting: Sadaqah Jariyah that is recited for years.</p>
              <ul>
                <li><Check size={18} aria-hidden="true" /> Sponsor a Quran class or a teacher</li>
                <li><Check size={18} aria-hidden="true" /> Provide copies of the Mushaf and learning materials</li>
                <li><Check size={18} aria-hidden="true" /> Help open a learning space in a camp or village</li>
              </ul>
              <div className="btn-row">
                <Link href="/quran-partnership" className="btn btn--gold">Become a partner</Link>
                <Link href="/donate/quran" className="btn btn--ghost">Donate for Quran</Link>
              </div>
            </article>
            <article className="cause cause--refugee">
              <span className="cause__tag">Rohingya refugees</span>
              <h3>Help Rohingya families in Bangladesh and Myanmar</h3>
              <p>Over a million Rohingya live in the camps of Cox&apos;s Bazar, and hundreds of thousands more are trapped in camps inside Myanmar. Help reach them.</p>
              <ul>
                <li><Check size={18} aria-hidden="true" /> Schooling for children in the Cox&apos;s Bazar camps</li>
                <li><Check size={18} aria-hidden="true" /> Learning and support inside Arakan State, Myanmar</li>
                <li><Check size={18} aria-hidden="true" /> Direct contact with our team for larger gifts</li>
              </ul>
              <div className="btn-row">
                <Link href="/donate/bangladesh" className="btn btn--gold">Donate for refugees</Link>
                <Link href="/rohingya-refugees" className="btn btn--ghost">See what is missing</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="every-community">
        <div className="container split">
          <div>
            <span className="eyebrow">For every community</span>
            <h2 id="every-community" className="mb-1">Not one people. Every child who needs to read.</h2>
            <p className="lead">
              The command to read was given to all of humanity. Iqra Society works with communities across Myanmar and Bangladesh wherever children are cut off from
              the Quran, from school or from basic help. Rohingya families are one focus, and our classes already bring
              Rohingya, Rakhine, Bamar and other children together.
            </p>
          </div>
          <div className="card">
            <h3>Is your community in need?</h3>
            <p>If you lead a mosque, madrasa, school or community group in Myanmar or Bangladesh and need Quran teachers, learning materials or support, write to us. Donors and partners who want to reach a particular community are welcome too.</p>
            <div className="btn-row mt-2">
              <a href={mailto('Help for our community')} className="btn btn--emerald">Email us</a>
              <a href={SITE.whatsapp} className="btn btn--outline" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="missing">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What Rohingya refugees are missing</span>
            <h2 id="missing">The need is growing while help shrinks.</h2>
            <p className="lead">These figures come from the United Nations. They show why community-led schools matter more than ever.</p>
          </div>
          <NeedsGrid needs={needs} />
          <div className="btn-row mt-3">
            <Link href="/rohingya-refugees" className="btn btn--gold">Read the full picture <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-it-works">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">How giving works</span>
            <h2 id="how-it-works">Simple, secure, and sent where you choose.</h2>
          </div>
          <ol className="steps">
            <li className="step"><h3>Choose a cause</h3><p>Quran education, refugees in Bangladesh, communities in Myanmar, or wherever it is needed most.</p></li>
            <li className="step"><h3>Pay securely</h3><p>Use PayPal or any debit or credit card through PayPal&apos;s secure checkout. We never see your card details.</p></li>
            <li className="step"><h3>Get your receipt</h3><p>PayPal emails you a receipt straight away. Your gift is tagged with the cause you picked.</p></li>
            <li className="step"><h3>We put it to work</h3><p>Our team directs your gift to that cause and shares updates in our newsroom and social channels.</p></li>
          </ol>
          <p className="center mt-2">
            <Link href="/donate#how-it-works">Read more about how donations work</Link>
            {' · '}
            <Link href="/donate-worldwide">Give from India, Pakistan, Bangladesh, Nepal, Afghanistan &amp; worldwide</Link>
          </p>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="programs">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2 id="programs">Faith, education and character.</h2>
            <p className="lead">We teach the Noble Quran alongside modern subjects, nurturing children of noble character who are ready for the world.</p>
          </div>
          <div className="grid grid--4">
            {programs.map(({ icon: Icon, title, text }) => (
              <div className="card card--hover" key={title}>
                <div className="card__icon"><Icon size={24} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="btn-row mt-3">
            <Link href="/programs" className="btn btn--outline">Explore our programs</Link>
            <Link href="/about" className="btn btn--outline">Read our story</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="hadith">
        <div className="container center">
          <School size={32} className="mb-2" style={{ margin: '0 auto 1.5rem', color: 'var(--gold-500)' }} aria-hidden="true" />
          <h2 id="hadith" className="visually-hidden">Why we teach</h2>
          <blockquote className="quote">
            &ldquo;The seeking of knowledge is obligatory for every Muslim.&rdquo;
            <cite className="quote-cite">Prophet Muhammad ﷺ, Sunan Ibn Majah</cite>
          </blockquote>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="news">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Newsroom</span>
            <h2 id="news">Education, news &amp; stories.</h2>
          </div>
          <div className="grid grid--3">
            {blogPosts.slice(0, 3).map((post) => (
              <Link href={`/newsroom/${post.slug}`} key={post.id} className="post-card">
                <div className="post-card__art"><span className={post.region ? "post-card__region" : undefined} aria-hidden="true">{post.region || "اقرأ"}</span></div>
                <div className="post-card__body">
                  <div className="post-card__meta"><span className="pill">{post.category}</span><span>{post.date}</span></div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="card__more">Read article <ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="btn-row mt-3"><Link href="/newsroom" className="btn btn--outline">View all newsroom articles <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-us">
        <div className="container split">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2 id="contact-us" className="mb-1">Want to give more, partner, or ask a question?</h2>
            <p className="lead">
              Mosques, schools, foundations and families partner with us on Quran education and refugee support. Write or call, and a member of our team will reply personally.
            </p>
            <ul className="checks mt-2">
              <li><Check size={18} aria-hidden="true" /> Quran partnerships and sponsorships</li>
              <li><Check size={18} aria-hidden="true" /> Larger gifts, Zakat and group fundraising</li>
              <li><Check size={18} aria-hidden="true" /> Volunteering and media enquiries</li>
            </ul>
          </div>
          <ContactPanel subject="Partnership or donation enquiry" />
        </div>
      </section>
    </>
  );
}
