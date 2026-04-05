import React from 'react';
import styles from './Button.module.css';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({ 
  children, 
  href, 
  variant = 'primary', 
  onClick, 
  className = '',
  type = 'button'
}: ButtonProps) {
  const btnClass = `${styles.button} ${styles[variant]} ${className}`;
  
  if (href) {
    return (
      <Link href={href} className={btnClass}>
        {children}
      </Link>
    );
  }
  
  return (
    <button type={type} className={btnClass} onClick={onClick}>
      {children}
    </button>
  );
}
