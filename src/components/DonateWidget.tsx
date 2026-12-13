'use client';

import { useMemo, useState } from 'react';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { CAUSES, SITE, type CauseId } from '@/lib/site';

const AMOUNTS = ['5', '10', '25', '50', '100', '250'];
const MIN = 1;
const MAX = 10000;

type Props = { defaultCause?: CauseId; title?: string; intro?: string; headingLevel?: 'h2' | 'h3' };

export default function DonateWidget({
  defaultCause = 'general',
  title = 'Make your donation',
  intro = 'Choose a cause and an amount. Pay with PayPal or any debit or credit card. No PayPal account needed.',
  headingLevel = 'h2',
}: Props) {
  const [cause, setCause] = useState<CauseId>(defaultCause);
  const [preset, setPreset] = useState<string>('50');
  const [custom, setCustom] = useState('');
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const amount = preset === 'custom' ? custom : preset;
  const num = Number(amount);
  const valid = Number.isFinite(num) && num >= MIN && num <= MAX;
  const value = valid ? num.toFixed(2) : '';
  const causeInfo = CAUSES.find((c) => c.id === cause)!;
  const Heading = headingLevel;

  const options = useMemo(
    () => ({
      clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'test',
      currency: 'USD',
      intent: 'capture',
      components: 'buttons',
      'enable-funding': 'card',
    }),
    []
  );

  return (
    <div className="donate-box" id="donate-form">
      <Heading>{title}</Heading>
      <p>{intro}</p>

      {status && (
        <div className={`alert ${status.kind === 'ok' ? 'alert--ok' : 'alert--err'}`} role="status" aria-live="polite">
          {status.text}
        </div>
      )}

      <fieldset>
        <legend>1. Choose a cause</legend>
        <div className="chips">
          {CAUSES.map((c) => (
            <div className="chip" key={c.id}>
              <input
                type="radio"
                id={`cause-${c.id}`}
                name="cause"
                value={c.id}
                checked={cause === c.id}
                onChange={() => setCause(c.id)}
              />
              <label htmlFor={`cause-${c.id}`}>{c.label}</label>
            </div>
          ))}
        </div>
        <p className="cause-note">{causeInfo.description}</p>
      </fieldset>

      <fieldset>
        <legend>2. Choose an amount (USD)</legend>
        <div className="chips chips--amounts">
          {AMOUNTS.map((a) => (
            <div className="chip" key={a}>
              <input type="radio" id={`amt-${a}`} name="amount" value={a} checked={preset === a} onChange={() => setPreset(a)} />
              <label htmlFor={`amt-${a}`}>${a}</label>
            </div>
          ))}
        </div>
        <div className="amount-input">
          <span aria-hidden="true">$</span>
          <label htmlFor="amt-custom" className="visually-hidden">Other amount in US dollars</label>
          <input
            id="amt-custom"
            inputMode="decimal"
            placeholder="Other amount"
            value={custom}
            onFocus={() => setPreset('custom')}
            onChange={(e) => {
              setPreset('custom');
              setCustom(e.target.value.replace(/[^0-9.]/g, ''));
            }}
          />
        </div>
      </fieldset>

      <div className="donate-summary">
        <span>
          {causeInfo.short}
          <br />
          <span className="small muted">One-time donation</span>
        </span>
        <strong>{valid ? `$${num.toLocaleString('en-US', { maximumFractionDigits: 2 })}` : '—'}</strong>
      </div>

      <div className="paypal-slot">
        {valid ? (
          <PayPalScriptProvider options={options}>
            <PayPalButtons
              forceReRender={[value, cause]}
              style={{ layout: 'vertical', shape: 'pill', color: 'gold', label: 'donate', height: 50, tagline: false }}
              createOrder={(_data, actions) =>
                actions.order.create({
                  intent: 'CAPTURE',
                  purchase_units: [
                    {
                      description: `Donation to Iqra Society: ${causeInfo.label}`.slice(0, 127),
                      custom_id: `iqra-${cause}`,
                      amount: { currency_code: 'USD', value },
                    },
                  ],
                  application_context: { shipping_preference: 'NO_SHIPPING', brand_name: 'Iqra Society' },
                })
              }
              onApprove={async (_data, actions) => {
                if (!actions.order) return;
                const details = await actions.order.capture();
                const name = details.payer?.name?.given_name;
                setStatus({
                  kind: 'ok',
                  text: `JazakAllahu khairan${name ? `, ${name}` : ''}! Your $${value} donation for ${causeInfo.label.toLowerCase()} went through. PayPal will email your receipt. Reference: ${details.id}.`,
                });
              }}
              onCancel={() => setStatus({ kind: 'err', text: 'The payment was cancelled. Nothing was charged.' })}
              onError={() =>
                setStatus({
                  kind: 'err',
                  text: `The payment could not be completed. Please try again, or email ${SITE.email} and we will help you give another way.`,
                })
              }
            />
          </PayPalScriptProvider>
        ) : (
          <p className="alert alert--err">Please enter an amount between ${MIN} and ${MAX.toLocaleString()}.</p>
        )}
      </div>

      <div className="donate-secure">
        <span><Lock size={13} /> Secured by PayPal</span>
        <span><CreditCard size={13} /> Visa, Mastercard, Amex</span>
        <span><ShieldCheck size={13} /> We never see your card</span>
      </div>
    </div>
  );
}
