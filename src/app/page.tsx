import styles from './page.module.css';
import Button from '@/components/Button';
import PayPalButton from '@/components/PayPalButton';
import { BookOpen, Users, Globe2, Heart } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.heroBadge}>Founded by Rohingya, for all of Myanmar</span>
            <h1 className="animate-fade-in">Educating Rohingya Children.<br />Rebuilding Myanmar's Future.</h1>
            <p className="animate-fade-in delay-100">
              Despite genocide, we believe in education. From Rohingya villages to inter-community classrooms, we bring learning to every child who has been left behind.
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
          <h2>Education is a Human Right</h2>
          <p className={styles.missionText}>
            While our focus stems from the urgent needs of Rohingya children—survivors of genocide and forced displacement—Iqra Society actively works to build bridges. We extend our educational programs to all ethnic communities across Myanmar including Rakhine, Bamar, and Shan. We believe that shared classrooms are the foundation of a peaceful, inclusive future.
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
