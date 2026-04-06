'use client';

import React, { useState } from 'react';
import PayPalButton from './PayPalButton';
import styles from '@/app/donate/page.module.css';

const presetAmounts = ['1', '5', '10', '20', '50'];

export default function DonateForm() {
  const [selectedAmount, setSelectedAmount] = useState('50');
  const [isCustom, setIsCustom] = useState(false);
  const [customAmount, setCustomAmount] = useState('');

  const handlePresetClick = (amt: string) => {
    setSelectedAmount(amt);
    setIsCustom(false);
    setCustomAmount('');
  };

  const handleCustomClick = () => {
    setIsCustom(true);
    setSelectedAmount(customAmount || '100'); // fallback default
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, '');
    setCustomAmount(val);
    if (val) {
      setSelectedAmount(val);
    }
  };

  return (
    <div className={styles.paymentBox}>
      <h3 className={styles.paymentBoxTitle}>Make an Impact Today</h3>
      
      <div className={styles.amountSelector}>
        {presetAmounts.map((amt) => (
          <button
            key={amt}
            type="button"
            className={`${styles.amountBtn} ${!isCustom && selectedAmount === amt ? styles.activeAmount : ''}`}
            onClick={() => handlePresetClick(amt)}
          >
            ${amt}
          </button>
        ))}
        <button
          type="button"
          className={`${styles.amountBtn} ${isCustom ? styles.activeAmount : ''}`}
          onClick={handleCustomClick}
        >
          Custom
        </button>
      </div>

      {isCustom && (
        <div className={styles.customInputWrapper}>
          <span className={styles.currencySymbol}>$</span>
          <input
            type="text"
            className={styles.customInput}
            value={customAmount}
            onChange={handleCustomChange}
            placeholder="Enter Amount"
          />
        </div>
      )}

      <div className={styles.paypalWrapper}>
        <PayPalButton 
          itemName="Donation to Iqra Society" 
          amount={selectedAmount || '1'} 
        />
      </div>
    </div>
  );
}
