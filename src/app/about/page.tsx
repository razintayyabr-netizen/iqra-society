import Link from 'next/link';
import type { Metadata } from 'next';
import { Heart } from 'lucide-react';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Our Story: Rohingya History & the Mission Behind Iqra Society',
  description:
    'Learn about the Rohingya educational crisis and how Iqra Society, founded by Rohingya, responds by teaching the Noble Quran and providing education in Bangladesh and Myanmar.',
  alternates: { canonical: '/about' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Our Story | Iqra Society',
    description: 'Founded by Rohingya. Guiding with faith, educating for the future.',
    url: '/about',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Our Story | Iqra Society',
    description: 'Founded by Rohingya. Guiding with faith, educating for the future.',
  },
};

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Founded by Rohingya. Guided by faith."
        lead="Iqra Society was founded by Rohingya people to answer generations of denied education with the light of the Quran and the power of learning."
        crumbs={[{ href: '/about', label: 'Our story' }]}
      />

      <section className="section">
        <div className="container split split--wide-left split--top">
          <div className="prose">
            <span className="eyebrow">History</span>
            <h2 style={{ marginTop: 0 }}>A Legacy of Persecution: From 1784 to Present</h2>
            <p>
              The plight of the Rohingya people is not a recent phenomenon. Our history of persecution dates back to 1784, when the independent Kingdom of Arakan was conquered by the Burmese Empire under King Bodawpaya. Thousands of Rohingya were forced to flee their ancestral homes—the first of many devastating displacements. Throughout the centuries, and escalating significantly with the 1982 Citizenship Law, the Rohingya have been systematically stripped of their basic human rights, rendered permanently stateless in the land of their birth.
            </p>
            <p>
              One of the most insidious tools of this ongoing genocide has been the deliberate and systematic denial of education. For generations, state-sponsored marginalization has functioned to keep our people impoverished and voiceless. Rohingya children were barred from attending state schools, village learning centers were violently shut down, and Rohingya teachers were dismissed from their posts.
            </p>
            <p>
              Under extreme discriminatory laws and severe movement restrictions, even if a child managed to complete primary schooling in their village, traveling to a town to attend high school or university was made legally impossible. The ongoing violence has further dismantled any remaining infrastructure, forcing countless children into displacement camps where officially recognized schooling does not exist. The erasure of the Rohingya identity extends directly to the denial of their right to learn, read, and hope.
            </p>
          </div>
          <aside className="card sticky" style={{ background: 'var(--emerald-950)', borderColor: 'var(--emerald-950)' }}>
            <p className="arabic" lang="ar" style={{ fontSize: '3rem', color: 'var(--gold-400)', lineHeight: 1.2, textAlign: 'left' }}>اقْرَأْ</p>
            <h3 style={{ color: 'var(--white)', marginTop: '0.75rem' }}>Why &ldquo;Iqra&rdquo;?</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>
              &ldquo;Iqra&rdquo; is an Arabic word meaning <strong style={{ color: 'var(--gold-400)' }}>&ldquo;Read&rdquo;</strong>. It embodies the first command revealed in the Noble Qur&rsquo;an, symbolizing the pursuit of knowledge as a divine mandate.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '1rem' }}>
              When the founders of the Society came together, they chose a name that transcends despair. Iqra represents our core religious duty: to promote Deen, teach the wisdom of the Quran, and nurture noble character among the youth. We believe that true resilience is built upon a foundation of unshakeable faith and comprehensive education.
            </p>
          </aside>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container grid grid--2">
          <div className="card">
            <span className="eyebrow">Mission</span>
            <h3>Our Mission</h3>
            <p>
              To promote Deen and teach the Noble Quran to Rohingya children and communities across Myanmar. We aim to provide accessible, high-quality education that blends Islamic studies with worldly knowledge, nurturing individuals of upright and noble character.
            </p>
          </div>
          <div className="card">
            <span className="eyebrow">Vision</span>
            <h3>Our Vision</h3>
            <p>
              A Myanmar illuminated by the light of the Quran, where strong faith and education serve as a bridge to overcome hardship, shaping a generation of noble, empowered believers.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card mb-2">
            <span className="eyebrow">Who we serve</span>
            <h3>Open to every community</h3>
            <p>
              Our story begins with the Rohingya, but the command to read belongs to everyone. We work with communities across
              Myanmar and Bangladesh, and welcome families, teachers and partners from any background who need Quran education,
              schooling or humanitarian help.
            </p>
          </div>
          <div className="cta-band">
            <div>
              <h2>Be part of the story.</h2>
              <p>Help a child read the Quran and go to school. Give by PayPal or card, or partner with us.</p>
            </div>
            <div className="btn-row">
              <Link href="/donate" className="btn btn--gold"><Heart size={18} aria-hidden="true" /> Donate</Link>
              <Link href="/quran-partnership" className="btn btn--ghost">Quran partnership</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
