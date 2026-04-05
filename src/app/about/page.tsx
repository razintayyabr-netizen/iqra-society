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
              "Iqra" is an Arabic word meaning <strong>"Read"</strong>. It embodies the first command revealed in the Qur’an, symbolizing the pursuit of knowledge as a divine mandate.
            </p>
            <p>
              When the founders of the Society—survivors and witnesses of the atrocity—came together, they chose a name that transcends despair. Iqra represents enlightenment over ignorance, and the fierce belief that education is the ultimate act of resilience.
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
                To ensure accessible, quality, and safe education for every Rohingya child, while extending educational access to all children across Myanmar, regardless of ethnicity or religion.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Our Vision</h3>
              <p>
                A Myanmar where no child is denied the right to learn, and where education serves as a bridge to overcome hatred, division, and conflict.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
