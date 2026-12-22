'use client';

import { useId, useMemo, useState } from 'react';
import { PayPalButtons, PayPalScriptProvider, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { CreditCard, Lock, MessageCircle, Mail, Share2, ShieldCheck, Heart, Check, Copy } from 'lucide-react';
import { CAUSES, SITE, type CauseId } from '@/lib/site';

const AMOUNTS = ['5', '10', '25', '50', '100', '250'];
const MIN = 1;
const MAX = 10000;
const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID?.trim() || '';
const PAYPAL_CONFIGURED = Boolean(PAYPAL_CLIENT_ID && PAYPAL_CLIENT_ID.toLowerCase() !== 'test');

type Props = { defaultCause?: CauseId; defaultAmount?: string; title?: string; intro?: string; headingLevel?: 'h2' | 'h3' };

function SdkStatus() {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();
  if (isPending) return <p className="paypal-loading" role="status">Loading secure PayPal and card payment…</p>;
  if (isRejected)
    return (
      <div className="alert alert--err" role="alert">
        The payment buttons could not load on this device or network. You can still give: message us on{' '}
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> or email{' '}
        <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('I want to donate')}`}>{SITE.email}</a> and we will help you right away.
      </div>
    );
  return null;
}

function ShareButton({ cause, value }: { cause: CauseId; value: string }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const url = `${SITE.url}/donate?cause=${encodeURIComponent(cause)}${value ? `&amount=${encodeURIComponent(value)}` : ''}#donate-form`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyFailed(true);
    }
  };
  const share = async () => {
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title: 'Donate to Iqra Society', text: 'Support Quran education and humanitarian aid in Myanmar and Bangladesh.', url });
      } else {
        await copy();
      }
    } catch {
      /* Closing the native share sheet is not an error. */
    }
  };
  return (
    <div className="donate-share">
      <div className="donate-share__heading"><Share2 size={17} aria-hidden="true" /><strong>Share this donation</strong></div>
      <p className="small">Send a link with your selected cause and amount. Friends can change either before paying.</p>
      <div className="btn-row">
        <button type="button" className="btn btn--outline btn--sm" onClick={copy}><Copy size={15} aria-hidden="true" /> {copied ? 'Copied!' : 'Copy link'}</button>
        <button type="button" className="btn btn--outline btn--sm" onClick={share}><Share2 size={15} aria-hidden="true" /> Share</button>
      </div>
      <span className="visually-hidden" role="status">{copied ? 'Donation link copied' : ''}</span>
      <a className="donate-share__fallback" href={url} target="_blank" rel="noopener noreferrer">{copyFailed ? "Open or copy this link manually" : "Open donation link"}</a>
    </div>
  );
}

export default function DonateWidget({
  defaultCause = 'general',
  defaultAmount,
  title = 'Make your donation',
  intro = 'Choose the cause and amount that feel right for you.',
  headingLevel = 'h2',
}: Props) {
  const widgetId = useId();
  const [processing, setProcessing] = useState(false);
  const [cause, setCause] = useState<CauseId>(defaultCause);
  const startAmount = defaultAmount && Number(defaultAmount) >= MIN && Number(defaultAmount) <= MAX ? String(Number(defaultAmount)) : '50';
  const [preset, setPreset] = useState<string>(AMOUNTS.includes(startAmount) ? startAmount : 'custom');
  const [custom, setCustom] = useState(AMOUNTS.includes(startAmount) ? '' : startAmount);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const amount = preset === 'custom' ? custom : preset;
  const num = Number(amount);
  const valid = /^\d+(?:\.\d{1,2})?$/.test(amount) && Number.isFinite(num) && num >= MIN && num <= MAX;
  const value = valid ? num.toFixed(2) : '';
  const causeInfo = CAUSES.find((c) => c.id === cause)!;
  const Heading = headingLevel;

  const options = useMemo(
    () => ({
      clientId: PAYPAL_CLIENT_ID,
      currency: 'USD',
      intent: 'capture',
      components: 'buttons',
      'enable-funding': 'card',
    }),
    []
  );

  return (
    <div className="donate-box" id="donate-form">
      <div className="donate-card__header">
        <div className="donate-card__symbol"><Heart size={22} aria-hidden="true" /></div>
        <div><span className="donate-card__kicker">One-time gift · USD</span><Heading>{title}</Heading></div>
      </div>
      <p className="donate-card__intro">{intro}</p>

      {status && (
        <div className={`alert ${status.kind === 'ok' ? 'alert--ok' : 'alert--err'}`} role="status" aria-live="polite">
          {status.text}
        </div>
      )}

      <fieldset disabled={processing || status?.kind === 'ok'}>
        <legend>1. Choose a cause</legend>
        <div className="chips">
          {CAUSES.map((c) => (
            <div className="chip" key={c.id}>
              <input
                type="radio"
                id={`${widgetId}-cause-${c.id}`}
                name={`${widgetId}-cause`}
                value={c.id}
                checked={cause === c.id}
                onChange={() => { setCause(c.id); setStatus(null); }}
              />
              <label htmlFor={`${widgetId}-cause-${c.id}`}>{c.short === "Most needed" ? "Where most needed" : c.label}</label>
            </div>
          ))}
        </div>
        <p className="cause-note">{causeInfo.description}</p>
      </fieldset>

      <fieldset disabled={processing || status?.kind === 'ok'}>
        <legend>2. Choose an amount (USD)</legend>
        <div className="chips chips--amounts">
          {AMOUNTS.map((a) => (
            <div className="chip" key={a}>
              <input type="radio" id={`${widgetId}-amt-${a}`} name={`${widgetId}-amount`} value={a} checked={preset === a} onChange={() => { setPreset(a); setStatus(null); }} />
              <label htmlFor={`${widgetId}-amt-${a}`}>${a}</label>
            </div>
          ))}
        </div>
        <div className="amount-input">
          <span aria-hidden="true">$</span>
          <label htmlFor={`${widgetId}-amt-custom`} className="visually-hidden">Other amount in US dollars</label>
          <input
            id={`${widgetId}-amt-custom`}
            inputMode="decimal"
            placeholder="Other amount"
            value={custom}
            onFocus={() => setPreset('custom')}
            onChange={(e) => {
              setPreset('custom');
              setCustom(e.target.value.replace(/[^0-9.]/g, ''));
              setStatus(null);
            }}
          />
        </div>
      </fieldset>

      <div className="donate-summary" aria-live="polite">
        <span>
          {causeInfo.short}
          <br />
          <span className="small muted">Your selected gift</span>
        </span>
        <strong>{valid ? `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—'}</strong>
      </div>

      <div className="donate-methods" aria-label="Payment methods">
        <div className="donate-methods__title"><Lock size={15} aria-hidden="true" /><strong>Secure payment with PayPal</strong></div>
        <div className="donate-methods__logos" aria-label="PayPal, Visa, Mastercard, American Express">
          <span className="pay-logo pay-logo--paypal">PayPal</span><span className="pay-logo pay-logo--visa">VISA</span><span className="pay-logo pay-logo--mc">Mastercard</span><span className="pay-logo pay-logo--amex">AMEX</span>
        </div>
        <p className="small">Use your PayPal account or an eligible debit or credit card. Guest card checkout is offered where PayPal supports it.</p>
      </div>
      <div className="paypal-slot">
        {status?.kind === 'ok' ? (
          <button type="button" className="btn btn--outline btn--block" onClick={() => setStatus(null)}><Check size={18} aria-hidden="true" /> Make another gift</button>
        ) : !PAYPAL_CONFIGURED ? (
          <p className="alert alert--err" role="alert">Online donations are temporarily unavailable. Please contact our team using the options below.</p>
        ) : valid ? (
          <PayPalScriptProvider options={options}>
            <SdkStatus />
            <PayPalButtons
              forceReRender={[value, cause]}
              disabled={processing}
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
                setProcessing(true);
                try {
                  if (!actions.order) throw new Error('Missing PayPal order');
                  const details = await actions.order.capture();
                  const captures = details.purchase_units?.[0]?.payments?.captures;
                  const capture = captures?.[0];
                  const completed =
                    details.status === 'COMPLETED' &&
                    captures?.length === 1 &&
                    capture?.status === 'COMPLETED' &&
                    capture.amount?.currency_code === 'USD' &&
                    Number(capture.amount?.value) === Number(value);
                  if (!completed) {
                    setStatus({
                      kind: 'err',
                      text: `PayPal has not confirmed the donation as completed. Please check your PayPal activity or contact ${SITE.email} before trying again. Reference: ${details.id}.`,
                    });
                    return;
                  }
                  const name = details.payer?.name?.given_name;
                  setStatus({
                    kind: 'ok',
                    text: `JazakAllahu khairan${name ? `, ${name}` : ''}! Your $${value} donation for ${causeInfo.label.toLowerCase()} went through. PayPal will email your receipt. Reference: ${capture?.id || details.id}.`,
                  });
                } catch {
                  setStatus({
                    kind: 'err',
                    text: `We could not confirm this donation. Please check your PayPal activity for a charge before trying again, or contact ${SITE.email}.`,
                  });
                } finally {
                  setProcessing(false);
                }
              }}
              onCancel={() => setStatus({ kind: 'err', text: 'The PayPal checkout was cancelled.' })}
              onError={() =>
                setStatus({
                  kind: 'err',
                  text: `The payment could not be confirmed. Please check your PayPal activity before trying again, or email ${SITE.email}.`,
                })
              }
            />
          </PayPalScriptProvider>
        ) : (
          <p className="alert alert--err">Enter a USD amount from $${MIN} to $${MAX.toLocaleString()}, with up to two decimal places.</p>
        )}
      </div>

      {processing && <p className="paypal-loading" role="status">Confirming your payment with PayPal. Please keep this page open.</p>}
      <div className="donate-secure">
        <span><Lock size={13} /> Secured by PayPal</span>
        <span><CreditCard size={13} /> Card details handled by PayPal</span>
        <span><ShieldCheck size={13} /> We never see your card</span>
      </div>

      <div className="donate-help">
        <p className="small">Trouble paying, or want to give another way?</p>
        <div className="btn-row">
          <a className="btn btn--outline btn--sm" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} aria-hidden="true" /> WhatsApp</a>
          <a className="btn btn--outline btn--sm" href={`mailto:${SITE.email}?subject=${encodeURIComponent('I want to donate')}`}><Mail size={15} aria-hidden="true" /> Email</a>
        </div>
      </div>
      <ShareButton cause={cause} value={value} />
    </div>
  );
}
