import React from 'react';
import styles from './Button.module.css';
import { CreditCard } from 'lucide-react';

interface PayPalButtonProps {
  businessEmail?: string;
  itemName?: string;
  currency?: string;
  buttonText?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

export default function PayPalButton({
  businessEmail = "razintayyab@gmail.com",
  itemName = "Donation to Iqra Society",
  currency = "USD",
  buttonText = "Donate with PayPal",
  variant = 'primary',
  className = ''
}: PayPalButtonProps) {
  const btnClass = `${styles.button} ${styles[variant]} ${className}`;

  return (
    <form 
      action="https://www.paypal.com/cgi-bin/webscr" 
      method="post" 
      target="_blank" 
      rel="noopener noreferrer" 
      style={{ display: 'inline-block', width: className.includes('donateBtn') ? '100%' : 'auto' }}
      className={className.includes('donateBtn') ? className : ''}
    >
      <input type="hidden" name="cmd" value="_donations" />
      <input type="hidden" name="business" value={businessEmail} />
      <input type="hidden" name="item_name" value={itemName} />
      <input type="hidden" name="currency_code" value={currency} />
      <button 
        type="submit" 
        className={btnClass}
        style={{
          ...(className.includes('donateBtn') ? { width: '100%' } : {}),
          display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center'
        }}
      >
        <span>{buttonText}</span>
        <span style={{ fontSize: '0.75rem', fontWeight: 400, opacity: 0.9, display: 'flex', alignItems: 'center', gap: '4px' }}>
          <CreditCard size={14} /> Cards Accepted
        </span>
      </button>
    </form>
  );
}
