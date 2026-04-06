import styles from './page.module.css';
import Button from '@/components/Button';
import PayPalButton from '@/components/PayPalButton';
import { BookOpen, Users, Globe2, Heart } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Iqra Society | Donate to Educate Rohingya Children",
  description: "Iqra Society is a Rohingya-founded non-profit teaching the Noble Quran and providing education in Myanmar. We welcome Zakat and Sadaqah donations from the USA, Canada, UK, Europe, and the Middle East.",
};

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.heroBadge}>Founded by Rohingya, for all of Myanmar</span>
            <h1 className="animate-fade-in">Guiding with Faith.<br />Educating for the Future.</h1>
            <p className="animate-fade-in delay-100">
              We are dedicated to promoting Deen within Myanmar, teaching the Noble Quran to Rohingya children, and shaping a generation of noble character. Through both Islamic and contemporary education, we bring light to communities left behind. We welcome global support and Zakat from the USA, Canada, Europe, UK, and the Middle East.
            </p>
            <div className={`${styles.heroActions} animate-fade-in delay-200`}>
              <PayPalButton buttonText="Donate Now" variant="primary" />
              <Button href="/programs" variant="secondary">Our Programs</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.stats}>
        <div className={`container ${styles.statsContainer}`}>
          <div className={styles.statCard}>
            <Users className={styles.statIcon} />
            <h3>5,000+</h3>
            <p>Children Reached</p>
          </div>
          <div className={styles.statCard}>
            <BookOpen className={styles.statIcon} />
            <h3>50+</h3>
            <p>Community Schools</p>
          </div>
          <div className={styles.statCard}>
            <Globe2 className={styles.statIcon} />
            <h3>6</h3>
            <p>Regions Served</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.missionSection}`}>
        <div className="container text-center">
          <h2>Faith, Education, and Character</h2>
          <p className={styles.missionText}>
            At the heart of Iqra Society is the vital mission to promote Deen in Myanmar. We actively teach the Noble Quran to Rohingya children, instilling pure Islamic values and noble character traits. Alongside strong religious foundations, we provide modern educational programs, extending our resources to communities across the nation to foster a peaceful, enlightened, and united society.
          </p>
          <Button href="/about" variant="outline">Learn Our Story</Button>
        </div>
      </section>
      
      <section className={`section ${styles.ctaSection}`}>
        <div className="container text-center">
          <Heart className={styles.ctaIcon} />
          <h2>Join Our Mission</h2>
          <p className={styles.ctaText}>
            Your support provides textbooks, builds temporary learning spaces, and trains dedicated local teachers. Stand with us for education and justice.
          </p>
          <div className={styles.ctaActions}>
            <PayPalButton buttonText="Make a Donation" variant="primary" />
            <Button href="/contact" variant="outline">Volunteer With Us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
