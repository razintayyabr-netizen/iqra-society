'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, MessageCircle } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function StickyDonate() {
  const pathname = usePathname();
  if (pathname.startsWith('/donate')) return null;
  return (
    <div className="sticky-donate" role="region" aria-label="Quick donate">
      <Link href="/donate#donate-form" className="btn btn--gold"><Heart size={18} aria-hidden="true" /> Donate now</Link>
      <a href={SITE.whatsapp} className="btn btn--icon" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Iqra Society">
        <MessageCircle size={20} />
      </a>
    </div>
  );
}
