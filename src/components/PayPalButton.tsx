'use client';

import React from 'react';
import { PayPalButtons } from "@paypal/react-paypal-js";

interface PayPalButtonProps {
  businessEmail?: string;
  itemName?: string;
  currency?: string;
  buttonText?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  amount?: string;
}

export default function PayPalButton({
  itemName = "Donation to Iqra Society",
  currency = "USD",
  className = '',
  amount = "50.00" // Default donation amount
}: PayPalButtonProps) {
  
  return (
    <div className={className} style={{ width: className.includes('donateBtn') || className.includes('button') ? '100%' : 'auto', minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
      <PayPalButtons
        forceReRender={[amount, currency]}
        style={{ layout: "vertical", shape: "rect", label: "donate" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [
               {
                 description: itemName,
                 amount: {
                   currency_code: currency,
                   value: amount,
                 },
               },
            ],
          });
        }}
        onApprove={(data, actions) => {
          if (!actions.order) return Promise.resolve();
          return actions.order.capture().then((details) => {
            const name = details.payer?.name?.given_name || "Generous Donor";
            alert(`Thank you for your donation, ${name}! Your transaction was completed successfully.`);
          });
        }}
        onError={(err) => {
          console.error("PayPal Error:", err);
          alert("There was an error processing your payment. Please try again.");
        }}
      />
    </div>
  );
}
