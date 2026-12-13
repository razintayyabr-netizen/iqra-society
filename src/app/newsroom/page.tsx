import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { blogPosts } from '@/lib/blog-data';

export const metadata: Metadata = {
  title: 'Newsroom: Updates & Stories from Iqra Society',
  description: 'The latest updates, stories of faith, and news from Iqra Society about Rohingya education and Quran teaching.',
  alternates: { canonical: '/newsroom' },
  openGraph: { title: 'Newsroom | Iqra Society', description: 'Updates, stories, and insights from Iqra Society.', url: '/newsroom' },
};

export default function NewsroomPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="Newsroom & Stories"
        lead="Updates, stories, and insights from Iqra Society."
        crumbs={[{ href: '/newsroom', label: 'Newsroom' }]}
      />
      <section className="section">
        <div className="container grid grid--3">
          {blogPosts.map((post) => (
            <Link href={`/newsroom/${post.slug}`} key={post.id} className="post-card">
              <div className="post-card__art"><span aria-hidden="true">اقرأ</span></div>
              <div className="post-card__body">
                <div className="post-card__meta"><span className="pill">{post.category}</span><time>{post.date}</time></div>
                <h2 style={{ fontSize: '1.3rem' }}>{post.title}</h2>
                <p>{post.excerpt}</p>
                <span className="card__more">Read article <ArrowRight size={16} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
