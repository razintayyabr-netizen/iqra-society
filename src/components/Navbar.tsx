'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import Brand from './Brand';
import { NAV, SITE } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__contacts">
            <a href={`mailto:${SITE.email}`}><Mail size={14} aria-hidden="true" /> {SITE.email}</a>
            <a href={`tel:${SITE.phone}`} className="topbar__hide-sm"><Phone size={14} aria-hidden="true" /> {SITE.phoneDisplay}</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={14} aria-hidden="true" /> WhatsApp</a>
          </div>
          <span className="topbar__note">Donate by PayPal or card · Zakat &amp; Sadaqah welcome</span>
        </div>
      </div>
      <header className="header">
        <div className="container header__inner">
          <Brand />
          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header__cta">
            <Link href="/donate" className="btn btn--gold btn--sm">
              <Heart size={16} aria-hidden="true" /> Donate
            </Link>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" data-open={open} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <Brand />
          <button type="button" className="menu-btn" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Mobile">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} tabIndex={open ? 0 : -1}>
              {item.label}
            </Link>
          ))}
          <Link href="/impact" tabIndex={open ? 0 : -1}>Impact</Link>
        </nav>
        <div className="mobile-menu__contacts">
          <Link href="/donate" className="btn btn--gold btn--block" tabIndex={open ? 0 : -1}>
            <Heart size={18} aria-hidden="true" /> Donate now
          </Link>
          <a href={`mailto:${SITE.email}`} tabIndex={open ? 0 : -1}><Mail size={16} /> {SITE.email}</a>
          <a href={`tel:${SITE.phone}`} tabIndex={open ? 0 : -1}><Phone size={16} /> {SITE.phoneDisplay}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}><MessageCircle size={16} /> WhatsApp us</a>
        </div>
      </div>
    </>
  );
}
