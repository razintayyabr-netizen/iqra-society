import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import { BookOpen, MapPin, Mail, Phone, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <BookOpen className={styles.logoIcon} />
            <span className={styles.logoText}>Iqra Society</span>
          </Link>
          <p className={styles.tagline}>
            Educating Rohingya Children.<br />
            Rebuilding Myanmar's Future.
          </p>
          <div className={styles.socials}>
            <a href="https://www.facebook.com/profile.php?id=61585761923472" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="https://www.instagram.com/iqr.asociety?igsh=cDFscmF3d3c5eWYx" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className={styles.linksColumn}>
          <h4>Explore</h4>
          <Link href="/about">Our Story</Link>
          <Link href="/programs">Programs</Link>
          <Link href="/impact">Impact & Stories</Link>
          <Link href="/newsroom">Newsroom</Link>
          <Link href="/contact">Get Involved</Link>
        </div>

        <div className={styles.contactColumn}>
          <h4>Contact Us</h4>
          <p className={styles.contactItem}>
            <Mail size={16} />
            <a href="mailto:iqrasociety07@gmail.com">iqrasociety07@gmail.com</a>
          </p>
          <p className={styles.contactItem}>
            <Phone size={16} />
            <a href="tel:+8801869625767">+88 01869 625767</a>
          </p>
          <p className={styles.contactItem}>
            <MapPin size={16} />
            <span>Cox's Bazar, Bangladesh <br/> Yangon, Myanmar</span>
          </p>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Iqra Society. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
