import React from 'react';
import DonateForm from '@/components/DonateForm';
import styles from './page.module.css';
import { Heart, BookOpen, GraduationCap, Users, Shield, Star } from 'lucide-react';

export const metadata = {
  title: 'Donate Now — Support Rohingya Education | Secure PayPal & Card Payment',
  description: 'Donate securely from USA, Canada, UK, Europe, or Middle East. Your Sadaqah Jariyah provides Quran education and schooling for Rohingya children. Pay via PayPal, Visa, or Mastercard. 100% goes to the ground.',
  openGraph: {
    title: 'Donate to Iqra Society — Every Dollar Educates a Rohingya Child',
    description: 'Secure donation via PayPal or credit card. Accepted worldwide from USA, Canada, UK, Europe, Middle East. Zakat & Sadaqah eligible.',
  },
};

export default function DonatePage() {
  return (
    <div className={styles.donateLayout}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div className={`container ${styles.heroInner}`}>
          <Heart className={styles.heroIcon} />
          <h1>Change a Life Today</h1>
          <p>
            &ldquo;Whoever teaches a verse of the Book of Allah, he will be rewarded for every time it is recited.&rdquo;
          </p>
        </div>
      </div>

      <div className={`container ${styles.mainGrid}`}>
        {/* Left: Impact Cards + Why Donate */}
        <div className={styles.impactSide}>
          <h2 className={styles.sectionTitle}>Your Impact</h2>
          <p className={styles.impactIntro}>
            Since 1784, the Rohingya people have been denied access to education. Your donation directly fights against over two centuries of oppression by placing the Quran and knowledge in the hands of those who need it most.
          </p>

          <div className={styles.impactGrid}>
            <div className={styles.impactCard}>
              <BookOpen className={styles.impactIcon} />
              <strong>$5</strong>
              <span>Provides Quran learning materials for one child for a month</span>
            </div>
            <div className={styles.impactCard}>
              <Star className={styles.impactIcon} />
              <strong>$10</strong>
              <span>Supplies notebooks, pens, and textbooks for a student</span>
            </div>
            <div className={styles.impactCard}>
              <GraduationCap className={styles.impactIcon} />
              <strong>$25</strong>
              <span>Covers a complete school kit with Islamic & modern materials</span>
            </div>
            <div className={styles.impactCard}>
              <Users className={styles.impactIcon} />
              <strong>$50</strong>
              <span>Funds a volunteer teacher&apos;s monthly expenses</span>
            </div>
            <div className={styles.impactCard}>
              <Heart className={styles.impactIcon} />
              <strong>$100</strong>
              <span>Feeds and educates 10 orphaned children for a week</span>
            </div>
            <div className={styles.impactCard}>
              <Shield className={styles.impactIcon} />
              <strong>$250</strong>
              <span>Establishes a new temporary classroom in a conflict zone</span>
            </div>
          </div>

          <div className={styles.trustSection}>
            <h3>Why Donate to Iqra Society?</h3>
            <ul className={styles.trustList}>
              <li>🕌 <strong>Deen First</strong> — We teach the Noble Quran alongside worldly education</li>
              <li>👥 <strong>Community Led</strong> — Founded and operated by Rohingya people themselves</li>
              <li>💯 <strong>100% Direct</strong> — Every dollar reaches the ground; we have zero overhead offices</li>
              <li>🛡️ <strong>Transparent</strong> — Regular updates shared via our Newsroom and social channels</li>
              <li>🌍 <strong>Real Impact</strong> — 5,000+ children reached across 50+ community schools</li>
            </ul>
          </div>

          <div className={styles.quoteBlock}>
            <p>&ldquo;Education is the most powerful weapon which you can use to change the world.&rdquo;</p>
            <cite>— Nelson Mandela</cite>
          </div>
        </div>

        {/* Right: Sticky Payment Form */}
        <div className={styles.formSide}>
          <DonateForm />
          <p className={styles.secureText}>
            🔒 Secure donation processed by PayPal.<br />
            Visa, Mastercard & all major cards accepted. No PayPal account required.<br />
            🌍 Welcoming support from USA, Canada, UK, Europe, Middle East, and worldwide.<br />
            💖 100% Zakat and Sadaqah eligible.
          </p>
        </div>
      </div>
    </div>
  );
}
