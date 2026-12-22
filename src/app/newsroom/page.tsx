import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { blogPosts, type BlogPost } from '@/lib/blog-data';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Newsroom: Education, Humanitarian Stories & Asia',
  description: 'Read Iqra Society updates, stories of faith, and sourced regional reports about education and displaced communities across Afghanistan, Pakistan, India, Bangladesh, Nepal, Malaysia, and Indonesia.',
  alternates: { canonical: '/newsroom' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Newsroom | Iqra Society',
    description: 'Community stories and sourced regional education coverage across South and Southeast Asia.',
    url: '/newsroom',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Newsroom | Iqra Society',
    description: 'Community stories and sourced regional education coverage across Asia.',
  },
};

function NewsCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/newsroom/${post.slug}`} className="post-card">
      <div className="post-card__art">
        {post.region ? <span className="post-card__region" aria-hidden="true">{post.region}</span> : <span aria-hidden="true">اقرأ</span>}
      </div>
      <div className="post-card__body">
        <div className="post-card__meta"><span className="pill">{post.category}</span><time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{post.date}</time></div>
        <h2 style={{ fontSize: '1.3rem' }}>{post.title}</h2>
        <p>{post.excerpt}</p>
        <span className="card__more">Read article <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export default function NewsroomPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="Stories that cross borders."
        lead="Education, faith and humanitarian issues across Asia, alongside updates from Iqra Society."
        crumbs={[{ href: '/newsroom', label: 'Newsroom' }]}
      >
        <div className="btn-row">
          <a className="btn btn--gold" href="#regional-news">Across Asia</a>
          <a className="btn btn--ghost" href="#community-stories">Our stories</a>
        </div>
      </PageHero>
      <section className="section" id="regional-news">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Regional coverage</span>
            <h2>Education across Asia</h2>
            <p>Learn about the challenges children and displaced communities face, with links to primary humanitarian sources. These are editorial briefings, not announcements of new Iqra Society projects.</p>
          </div>
          <div className="grid grid--3">
            {blogPosts.filter(post => post.region).map(post => <NewsCard key={post.id} post={post} />)}
          </div>
        </div>
      </section>
      <section className="section section--sand" id="community-stories">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Iqra Society</span><h2>Stories from our community</h2></div>
          <div className="grid grid--3">
            {blogPosts.filter(post => !post.region).map(post => <NewsCard key={post.id} post={post} />)}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Iqra Society Newsroom',
          url: `${SITE.url}/newsroom`,
          isPartOf: { '@id': `${SITE.url}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: blogPosts.map((post, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `${SITE.url}/newsroom/${post.slug}`,
              name: post.title,
            })),
          },
        }}
      />
    </>
  );
}
