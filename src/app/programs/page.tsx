import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import { BookOpen, Users, GraduationCap, MapPin, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Programs — Community Schools, Teacher Training & Emergency Education',
  description: 'Discover Iqra Society programs: Rohingya community schools, teacher training, and emergency education. Sponsor our impact from the USA, Canada, Europe, UK, and Middle East.',
  openGraph: {
    title: 'Programs — Iqra Society',
    description: 'Community schools, teacher training, and emergency education across Myanmar. Sponsor our programs globally from the US, Canada, EU, UK, and Middle East.',
  },
};

export default function Programs() {
  const programs = [
    {
      title: "Rohingya Community Schools",
      description: "Establishing safe learning spaces within Rohingya villages and displacement camps, ensuring continuous education despite conflict.",
      icon: <BookOpen className={styles.icon} />
    },
    {
      title: "Inter-Community Classes",
      description: "Bringing Rohingya, Rakhine, Bamar, and other children together to foster mutual understanding and break down ethnic barriers.",
      icon: <Users className={styles.icon} />
    },
    {
      title: "Teacher Training",
      description: "Recruiting and empowering Rohingya teachers, as well as local educators from all backgrounds, providing them with critical pedagogic skills.",
      icon: <GraduationCap className={styles.icon} />
    },
    {
      title: "Emergency Education",
      description: "Deploying mobile learning kits and temporary schools during active conflict and displacement surges to minimize learning gaps.",
      icon: <Search className={styles.icon} />
    }
  ];

  return (
    <div className={styles.programsPage}>
      <header className={styles.header}>
        <div className="container text-center">
          <h1>What We Do</h1>
          <p className={styles.subtitle}>Programs designed for impact, resilience, and unity.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className={styles.programGrid}>
            {programs.map((prog, index) => (
              <div key={index} className={styles.programCard}>
                <div className={styles.iconWrapper}>{prog.icon}</div>
                <h3>{prog.title}</h3>
                <p>{prog.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.mapSection}`}>
        <div className={`container ${styles.mapContainer}`}>
          <div className={styles.mapText}>
            <h2>Where We Work</h2>
            <p>
              Our operations span across Myanmar and neighboring displacement zones, 
              focusing on the areas of greatest need. Due to security concerns, we maintain 
              low-profile operations in specific conflict zones to protect our staff and students.
            </p>
            <ul className={styles.locationList}>
              <li>
                <MapPin className={styles.locationIcon} />
                <div>
                  <strong>Cox's Bazar, Bangladesh</strong>
                  <span>Serving displaced Rohingya children in the world's largest refugee camps.</span>
                </div>
              </li>
              <li>
                <MapPin className={styles.locationIcon} />
                <div>
                  <strong>Yangon, Myanmar</strong>
                  <span>Central operations and urban integration programs.</span>
                </div>
              </li>
              <li>
                <MapPin className={styles.locationIcon} />
                <div>
                  <strong>Rakhine State & Beyond</strong>
                  <span>Supporting inter-community schools in deeply affected villages.</span>
                </div>
              </li>
            </ul>
          </div>
          <div className={styles.mapVisual}>
            <div className={styles.mapPlaceholder}>
              <p>Map Visualization</p>
              <span>(Highlighting Rakhine, Yangon, and Cox's Bazar)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
