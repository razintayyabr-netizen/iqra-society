import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Newsroom — Updates, Stories & Insights from Iqra Society',
  description: 'Read the latest updates, stories of faith, and news from Iqra Society about Rohingya education and community development.',
  openGraph: {
    title: 'Newsroom — Iqra Society',
    description: 'Updates, stories, and insights from Iqra Society.',
  },
};

export default function NewsroomPage() {
  return (
    <div className={styles.newsroomPage}>
      <header className={styles.header}>
        <div className="container text-center">
          <h1>Newsroom & Stories</h1>
          <p className={styles.subtitle}>Updates, stories, and insights from Iqra Society.</p>
        </div>
      </header>

      <section className="section">
        <div className={`container ${styles.gridContainer}`}>
          {blogPosts.map((post) => (
            <Link href={`/newsroom/${post.slug}`} key={post.id} className={styles.card}>
              <div className={styles.cardImage}>
                {/* Placeholder for image */}
                <div className={styles.placeholderBg}></div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.meta}>
                  <span className={styles.category}>{post.category}</span>
                  <span className={styles.date}>{post.date}</span>
                </div>
                <h3 className={styles.title}>{post.title}</h3>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <span className={styles.readMore}>Read article &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
