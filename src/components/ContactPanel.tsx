import { Globe2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE, mailto } from '@/lib/site';

type Props = { title?: string; intro?: string; subject?: string };

export default function ContactPanel({
  title = 'Talk to our team',
  intro = 'Write or call us directly. We answer donors, partners and volunteers personally.',
  subject = 'Enquiry from iqrasociety.in',
}: Props) {
  return (
    <div className="contact-panel">
      <h3>{title}</h3>
      <p>{intro}</p>
      <div className="contact-list">
        <a className="contact-item" href={mailto(subject)}>
          <span className="contact-item__icon"><Mail size={20} /></span>
          <span><small>Email</small>{SITE.email}</span>
        </a>
        <a className="contact-item" href={`tel:${SITE.phone}`}>
          <span className="contact-item__icon"><Phone size={20} /></span>
          <span><small>Phone</small>{SITE.phoneDisplay}</span>
        </a>
        <a className="contact-item" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
          <span className="contact-item__icon"><MessageCircle size={20} /></span>
          <span><small>WhatsApp / Signal</small>{SITE.phoneDisplay}</span>
        </a>
        <a className="contact-item" href={SITE.url}>
          <span className="contact-item__icon"><Globe2 size={20} /></span>
          <span><small>Website</small>iqrasociety.in</span>
        </a>
      </div>
    </div>
  );
}
