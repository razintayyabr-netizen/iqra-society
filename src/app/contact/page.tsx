import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import PayPalButton from '@/components/PayPalButton';
import ContactForm from '@/components/ContactForm';
import { Mail, Phone, MapPin, Shield, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact & Get Involved — Volunteer, Partner, or Donate',
  description: 'Reach out to Iqra Society to volunteer, partner, or donate. Secure communication channels available for conflict-area operations.',
  openGraph: {
    title: 'Get Involved — Iqra Society',
    description: 'Reach out to volunteer, partner, or support Rohingya education.',
  },
};

export default function Contact() {
  return (
    <div className={styles.contactPage}>
      <header className={styles.header}>
        <div className="container text-center">
          <h1>Get Involved</h1>
          <p className={styles.subtitle}>Reach out securely to support, partner, or volunteer.</p>
        </div>
      </header>

      <section className="section">
        <div className={`container ${styles.contactContainer}`}>
          
          <div className={styles.infoSide}>
            <h2>Contact Information</h2>
            <p className={styles.securityNotice}>
              <Shield size={16} />
              <span>For the safety of our staff and students in conflict zones, some operational details are kept confidential. Secure communication channels are available upon request.</span>
            </p>

            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <div className={styles.iconBox}><Mail /></div>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:iqrasociety07@gmail.com">iqrasociety07@gmail.com</a></p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconBox}><Phone /></div>
                <div>
                  <strong>Phone / WhatsApp / Signal</strong>
                  <p><a href="tel:+8801869625767">+88 01869 625767</a></p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconBox}><MapPin /></div>
                <div>
                  <strong>Primary Focus Regions</strong>
                  <p>Cox&apos;s Bazar, Bangladesh</p>
                  <p>Yangon, Myanmar</p>
                </div>
              </div>
            </div>

            <div className={styles.donationCard}>
              <div className={styles.donationHeader}>
                <Heart className={styles.heartIcon} />
                <h3>Support Our Mission</h3>
              </div>
              <p>Your contribution directly funds community schools, temporary learning centers, and teacher salaries.</p>
              <PayPalButton buttonText="Donate Now" variant="primary" className={styles.donateBtn} />
            </div>
          </div>

          <div className={styles.formSide}>
            <ContactForm />
          </div>

        </div>
      </section>
    </div>
  );
}
