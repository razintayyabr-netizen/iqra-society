import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getPostBySlug } from '@/lib/blog-data';
import styles from './page.module.css';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className={styles.articlePage}>
      <header className={styles.articleHeader}>
        <div className="container">
          <Link href="/newsroom" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Newsroom
          </Link>
          <div className={styles.meta}>
            <span className={styles.category}>{post.category}</span>
            <span className={styles.date}>{post.date}</span>
          </div>
          <h1 className={styles.title}>{post.title}</h1>
        </div>
      </header>

      <div className={`container ${styles.contentContainer}`}>
        <div className={styles.heroImage}>
           <div className={styles.placeholderBg}></div>
        </div>
        <div 
          className={styles.articleBody} 
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />
      </div>
    </article>
  );
}
