import React from 'react';
import Link from 'next/link';
import Button from './Button';
import PayPalButton from './PayPalButton';
import styles from './Navbar.module.css';
import { BookOpen } from 'lucide-react';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <BookOpen className={styles.logoIcon} />
          <span className={styles.logoText}>Iqra Society</span>
        </Link>
        <nav className={styles.navLinks}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/about" className={styles.navLink}>Our Story</Link>
          <Link href="/programs" className={styles.navLink}>Programs</Link>
          <Link href="/impact" className={styles.navLink}>Impact</Link>
          <Link href="/newsroom" className={styles.navLink}>Newsroom</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
        </nav>
        <div className={styles.actions}>
          <PayPalButton buttonText="Donate" />
        </div>
      </div>
    </header>
  );
}
