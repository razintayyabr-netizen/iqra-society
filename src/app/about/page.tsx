import React from 'react';
import styles from './page.module.css';

export default function About() {
  return (
    <div className={styles.aboutPage}>
      <header className={styles.header}>
        <div className="container">
          <h1>Our Story</h1>
          <p className={styles.subtitle}>Founded by Rohingya. Serving all of Myanmar.</p>
        </div>
      </header>

      <section className="section">
        <div className={`container ${styles.gridContainer}`}>
          <div className={styles.textBlock}>
            <h2>The Impact of Genocide on Education</h2>
            <p>
              The ongoing genocide against the Rohingya people has systematically dismantled our infrastructure, including schools. Countless children have been forced into displacement, both within Myanmar and across borders. Education—a fundamental human right—has been stripped away, leaving an entire generation vulnerable. 
            </p>
            <p>
              Schools in camps and conflict zones often lack basic resources, qualified teachers, or official recognition. The erasure of the Rohingya identity extends to the denial of their right to learn, to read, and to hope.
            </p>
          </div>
          <div className={styles.imageBlockPlaceholder}>
            <div className={styles.imageContent}>
              <p>Image showing resilience of Rohingya children learning</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.missionSection}`}>
        <div className={`container ${styles.gridContainer}`}>
          <div className={styles.imageBlockPlaceholder}>
            <div className={styles.imageContent}>
              <p>Image showing diverse students together</p>
            </div>
          </div>
          <div className={styles.textBlock}>
            <h2>Why "Iqra"?</h2>
            <p>
              "Iqra" is an Arabic word meaning <strong>"Read"</strong>. It embodies the first command revealed in the Noble Qur’an, symbolizing the pursuit of knowledge as a divine mandate.
            </p>
            <p>
              When the founders of the Society came together, they chose a name that transcends despair. Iqra represents our core religious duty: to promote Deen, teach the wisdom of the Quran, and nurture noble character among the youth. We believe that true resilience is built upon a foundation of unshakeable faith and comprehensive education.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.visionMission}>
            <div className={styles.card}>
              <h3>Our Mission</h3>
              <p>
                To promote Deen and teach the Noble Quran to Rohingya children and communities across Myanmar. We aim to provide accessible, high-quality education that blends Islamic studies with worldly knowledge, nurturing individuals of upright and noble character.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Our Vision</h3>
              <p>
                A Myanmar illuminated by the light of the Quran, where strong faith and education serve as a bridge to overcome hardship, shaping a generation of noble, empowered believers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
