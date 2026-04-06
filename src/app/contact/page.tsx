import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import Button from '@/components/Button';
import PayPalButton from '@/components/PayPalButton';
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
                  <p>Cox's Bazar, Bangladesh</p>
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
            <div className={styles.formWrapper}>
              <h2>Send a Message</h2>
              <form className={styles.contactForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="Your Name" required />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="your@email.com" required />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" required>
                    <option value="" disabled selected>Select an option</option>
                    <option value="donate">Donation Inquiry</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="partner">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows={5} placeholder="How would you like to get involved?" required></textarea>
                </div>

                <Button type="submit" variant="primary">Send Secure Message</Button>
              </form>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
