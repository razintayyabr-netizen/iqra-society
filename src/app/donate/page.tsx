import React from 'react';
import DonateForm from '@/components/DonateForm';
import styles from './page.module.css';

export const metadata = {
  title: 'Donate to Iqra Society | Support Education',
  description: 'Your contribution directly helps educate Rohingya children and communities across Myanmar.',
};

export default function DonatePage() {
  return (
    <div className={styles.donateLayout}>
      <div className={styles.donateContainer}>
        <div className={styles.donateContent}>
          <div className={styles.textContent}>
            <h1>Support Our Mission</h1>
            <p className={styles.description}>
              Every contribution, no matter the size, helps us provide safe learning spaces, essential materials, and dedicated teachers. Help us promote Deen and bring education to the children who need it most.
            </p>
            <div className={styles.perks}>
              <div className={styles.perk}>
                <strong>$25</strong> provide a completely furnished school kit for a student.
              </div>
              <div className={styles.perk}>
                <strong>$50</strong> covers monthly expenses for a dedicated volunteer teacher.
              </div>
              <div className={styles.perk}>
                <strong>$150</strong> helps maintain our community school infrastructure.
              </div>
            </div>
            <p className={styles.secureText}>
              ✓ Secure donation seamlessly processed by PayPal. All major Credit & Debit cards accepted. No PayPal account required.
            </p>
          </div>
          
          <DonateForm />
        </div>
      </div>
    </div>
  );
}
