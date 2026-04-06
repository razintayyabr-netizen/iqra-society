'use client';

import React, { useState } from 'react';
import styles from '@/app/contact/page.module.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className={styles.formWrapper}>
      <h2>Send a Message</h2>

      {status === 'success' && (
        <div className={styles.successAlert}>
          ✅ Your message has been sent successfully! We will get back to you soon, Insha'Allah.
        </div>
      )}

      {status === 'error' && (
        <div className={styles.errorAlert}>
          ❌ {errorMsg}
        </div>
      )}

      <form className={styles.contactForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="subject">Subject</label>
          <select
            id="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          >
            <option value="" disabled>Select an option</option>
            <option value="donate">Donation Inquiry</option>
            <option value="volunteer">Volunteer</option>
            <option value="partner">Partnership</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={5}
            placeholder="How would you like to get involved?"
            value={formData.message}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
        </div>

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending...' : 'Send Secure Message'}
        </button>
      </form>
    </div>
  );
}
