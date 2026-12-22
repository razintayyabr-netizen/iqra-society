import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, Heart } from 'lucide-react';
import { blogPosts, getPostBySlug } from '@/lib/blog-data';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/newsroom/${post.slug}` },
    openGraph: {
      images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `/newsroom/${post.slug}`,
      publishedTime: new Date(post.date).toISOString(),
    },
    twitter: {
      images: ['/opengraph-image.jpg'],
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <article>
      <header className="page-hero">
        <div className="container" style={{ maxWidth: '52rem' }}>
          <Link href="/newsroom" className="breadcrumbs" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Newsroom
          </Link>
          <div className="post-card__meta" style={{ marginBottom: '1rem', color: 'rgba(255,255,255,0.7)' }}>
            <span className="pill">{post.category}</span>
            {post.region && <span className="article-region">{post.region}</span>}
            <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{post.date}</time>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>{post.title}</h1>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className="cta-band mt-3" style={{ maxWidth: '52rem', margin: '4rem auto 0' }}>
            <div>
              <h2 style={{ fontSize: '1.8rem' }}>{post.region ? 'Learn, share and connect.' : 'Keep the classrooms open.'}</h2>
              <p>{post.region ? 'This article is regional coverage, not a country-specific fundraising appeal. For Iqra Society’s current work in Myanmar and Bangladesh, explore our programmes.' : 'Support Quran and school education for Rohingya children by PayPal or card.'}</p>
            </div>
            <div className="btn-row">
              {post.region ? <Link href="/programs" className="btn btn--gold">Our programmes</Link> : <Link href="/donate" className="btn btn--gold"><Heart size={18} aria-hidden="true" /> Donate</Link>}
            </div>
          </div>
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
                { '@type': 'ListItem', position: 2, name: 'Newsroom', item: `${SITE.url}/newsroom` },
                { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE.url}/newsroom/${post.slug}` },
              ],
            },
            {
              '@type': 'Article',
              headline: post.title,
              description: post.excerpt,
              image: `${SITE.url}/opengraph-image.jpg`,
              datePublished: new Date(post.date).toISOString(),
              url: `${SITE.url}/newsroom/${post.slug}`,
              mainEntityOfPage: `${SITE.url}/newsroom/${post.slug}`,
              author: { '@type': 'Organization', name: 'Iqra Society', url: SITE.url },
              publisher: { '@id': `${SITE.url}/#organization` },
              articleSection: post.category,
              ...(post.region ? { about: { '@type': 'Place', name: post.region } } : {}),
            },
          ],
        }}
      />
    </article>
  );
}
