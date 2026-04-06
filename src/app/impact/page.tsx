import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import { FileText, Download, PlayCircle } from 'lucide-react';
import Button from '@/components/Button';

export const metadata: Metadata = {
  title: 'Impact & Stories — Witness the Difference Education Makes',
  description: 'See the impact of Iqra Society: stories from students, gallery of hope, and downloadable reports on genocide and education.',
  openGraph: {
    title: 'Impact & Stories — Iqra Society',
    description: 'Witness the difference education makes in the face of adversity.',
  },
};

export default function Impact() {
  const reports = [
    { title: "2025 Annual Education Access Report", date: "Jan 2026", size: "2.4 MB" },
    { title: "Genocide & Education Brief", date: "Nov 2025", size: "1.1 MB" },
    { title: "Multi-Ethnic Curriculum Framework", date: "Aug 2025", size: "3.5 MB" }
  ];

  return (
    <div className={styles.impactPage}>
      <header className={styles.header}>
        <div className="container text-center">
          <h1>Impact & Stories</h1>
          <p className={styles.subtitle}>Witness the difference education makes in the face of adversity.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className={styles.storyFeatured}>
            <div className={styles.storyVideo}>
              <div className={styles.videoPlaceholder}>
                <PlayCircle className={styles.playIcon} />
                <p>Play Story</p>
              </div>
            </div>
            <div className={styles.storyContent}>
              <span className={styles.tag}>Featured Story</span>
              <h2>A Future Reclaimed</h2>
              <p>
                "When our village was destroyed, I thought I would never hold a book again. Today, I am learning to read, write, and dream."
              </p>
              <p className={styles.storyAuthor}>- Ayesha, 12, Rohingya Student</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.gallerySection}`}>
        <div className="container">
          <h2 className="text-center">Moments of Hope</h2>
          <div className={styles.galleryGrid}>
            <div className={styles.galleryItem}>
              <div className={styles.imagePlaceholder}>Classroom Action</div>
            </div>
            <div className={styles.galleryItem}>
              <div className={styles.imagePlaceholder}>Teacher Training</div>
            </div>
            <div className={styles.galleryItem}>
              <div className={styles.imagePlaceholder}>Community Gathering</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.resourcesContainer}`}>
          <div className={styles.resourcesText}>
            <h2>Resources & Reports</h2>
            <p>
              Transparency and advocacy go hand-in-hand. Explore our documented findings on the impact of the genocide on education, and our frameworks for inclusive learning.
            </p>
          </div>
          <div className={styles.reportsList}>
            {reports.map((report, index) => (
              <div key={index} className={styles.reportCard}>
                <div className={styles.reportInfo}>
                  <FileText className={styles.reportIcon} />
                  <div>
                    <h4>{report.title}</h4>
                    <span>{report.date} • PDF • {report.size}</span>
                  </div>
                </div>
                <Button variant="outline" className={styles.downloadBtn}>
                  <Download size={16} /> Download
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
