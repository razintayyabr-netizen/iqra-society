import type { Metadata } from 'next';
import { Shield } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactPanel from '@/components/ContactPanel';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Iqra Society: Donate, Partner or Volunteer',
  description: `Contact Iqra Society about donations, Quran partnerships, help for refugees and communities in need, or volunteering. Email ${SITE.email}, phone/WhatsApp ${SITE.phoneDisplay}.`,
  alternates: { canonical: '/contact' },
  openGraph: {
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Iqra Society official logo' }],
    type: 'website',
    title: 'Contact | Iqra Society',
    description: 'Reach out to donate, partner, or volunteer.',
    url: '/contact',
  },
  twitter: {
    images: ['/opengraph-image.jpg'],
    card: 'summary_large_image',
    title: 'Contact | Iqra Society',
    description: 'Reach out to donate, partner, or volunteer.',
  },
};

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get involved"
        lead="Reach out to donate, partner on Quran education, ask for help for your community, support refugees, or volunteer. We reply to every message."
        crumbs={[{ href: '/contact', label: 'Contact' }]}
      />
      <section className="section">
        <div className="container split split--top">
          <div>
            <ContactPanel title="Contact information" />
            <p className="card mt-2 small" style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <Shield size={18} style={{ color: 'var(--emerald-700)', flex: 'none', marginTop: 3 }} aria-hidden="true" />
              <span>For the safety of our staff and students in conflict zones, some operational details are kept confidential. Secure communication channels are available upon request. Primary focus regions: {SITE.locations.join(' and ')}.</span>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
