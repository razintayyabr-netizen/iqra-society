import Link from 'next/link';
import type { Metadata } from 'next';
import { FileText, Mail } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { mailto } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Impact & Stories: The Difference Education Makes',
  description: 'See the impact of Iqra Society: stories from our classrooms and reports on education for children in need, available on request.',
  alternates: { canonical: '/impact' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Impact & Stories | Iqra Society',
    description: 'Witness the difference education makes in the face of adversity.',
    url: '/impact',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Impact & Stories | Iqra Society',
    description: 'Witness the difference education makes in the face of adversity.',
  },
};

const reports = [
  { title: '2025 Annual Education Access Report', date: 'Jan 2026' },
  { title: 'Genocide & Education Brief', date: 'Nov 2025' },
  { title: 'Multi-Ethnic Curriculum Framework', date: 'Aug 2025' },
];

export default function Impact() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="Impact & Stories"
        lead="Witness the difference education makes in the face of adversity."
        crumbs={[{ href: '/impact', label: 'Impact' }]}
      />

      <section className="section">
        <div className="container">
          <div className="stats" aria-label="Our reach">
            <div className="stat"><div className="stat__num">5,000+</div><div className="stat__label">Children reached</div></div>
            <div className="stat"><div className="stat__num">50+</div><div className="stat__label">Community schools</div></div>
            <div className="stat"><div className="stat__num">6</div><div className="stat__label">Regions served</div></div>
            <div className="stat"><div className="stat__num">2</div><div className="stat__label">Countries</div></div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container center">
          <span className="eyebrow">Featured</span>
          <h2 className="mb-2">A Future Reclaimed</h2>
          <blockquote className="quote">
            &ldquo;The seeking of knowledge is obligatory for every Muslim.&rdquo;
            <cite className="quote-cite">Prophet Muhammad ﷺ</cite>
          </blockquote>
          <div className="btn-row mt-3"><Link href="/newsroom" className="btn btn--gold">Read stories from the ground</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <span className="eyebrow">Transparency</span>
            <h2 className="mb-1">Resources &amp; Reports</h2>
            <p className="lead">
              Transparency and advocacy go hand-in-hand. Our documented findings on the impact of the genocide on education, and our frameworks for inclusive learning, are shared on request.
            </p>
          </div>
          <div className="grid">
            {reports.map((r) => (
              <div className="card" key={r.title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center' }}>
                  <FileText size={26} style={{ color: 'var(--emerald-700)', flex: 'none' }} aria-hidden="true" />
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: 0 }}>{r.title}</h3>
                    <span className="small muted">{r.date} · PDF</span>
                  </div>
                </div>
                <a className="btn btn--outline btn--sm" href={mailto(`Request: ${r.title}`)}><Mail size={15} aria-hidden="true" /> Request a copy</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
