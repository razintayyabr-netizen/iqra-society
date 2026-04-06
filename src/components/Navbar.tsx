'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { BookOpen, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} aria-label="Iqra Society Home">
          <BookOpen className={styles.logoIcon} />
          <span className={styles.logoText}>Iqra Society</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.navLinks} aria-label="Main navigation">
          <Link href="/" className={`${styles.navLink} ${pathname === '/' ? styles.active : ''}`}>Home</Link>
          <Link href="/about" className={`${styles.navLink} ${pathname === '/about' ? styles.active : ''}`}>Our Story</Link>
          <Link href="/programs" className={`${styles.navLink} ${pathname === '/programs' ? styles.active : ''}`}>Programs</Link>
          <Link href="/impact" className={`${styles.navLink} ${pathname === '/impact' ? styles.active : ''}`}>Impact</Link>
          <Link href="/newsroom" className={`${styles.navLink} ${pathname === '/newsroom' ? styles.active : ''}`}>Newsroom</Link>
          <Link href="/contact" className={`${styles.navLink} ${pathname === '/contact' ? styles.active : ''}`}>Contact</Link>
          <Link href="/donate" className={styles.donateLink}>Donate</Link>
        </nav>

        {/* Mobile: Donate + Hamburger */}
        <div className={styles.mobileActions}>
          <Link href="/donate" className={styles.mobileDonate}>Donate</Link>
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.mobileNav} aria-label="Mobile navigation">
          <Link href="/" className={`${styles.mobileLink} ${pathname === '/' ? styles.active : ''}`}>Home</Link>
          <Link href="/about" className={`${styles.mobileLink} ${pathname === '/about' ? styles.active : ''}`}>Our Story</Link>
          <Link href="/programs" className={`${styles.mobileLink} ${pathname === '/programs' ? styles.active : ''}`}>Programs</Link>
          <Link href="/impact" className={`${styles.mobileLink} ${pathname === '/impact' ? styles.active : ''}`}>Impact</Link>
          <Link href="/newsroom" className={`${styles.mobileLink} ${pathname === '/newsroom' ? styles.active : ''}`}>Newsroom</Link>
          <Link href="/contact" className={`${styles.mobileLink} ${pathname === '/contact' ? styles.active : ''}`}>Contact</Link>
          <Link href="/donate" className={styles.mobileDonateBtn}>Donate Now</Link>
        </nav>
      </div>
    </header>
  );
}
