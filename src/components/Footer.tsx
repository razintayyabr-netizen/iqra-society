import Link from 'next/link';
import { Facebook, Globe2, Heart, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Brand from './Brand';
import { SITE, mailto } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cta">
        <div className="container footer__cta-inner">
          <div>
            <h2>Every gift keeps a child learning.</h2>
            <p>
              Give once by PayPal or card, partner with us on Quran education, or write to us. We reply to every message.
            </p>
          </div>
          <div className="btn-row">
            <Link href="/donate" className="btn btn--gold"><Heart size={18} aria-hidden="true" /> Donate now</Link>
            <a href={mailto('Partnership with Iqra Society')} className="btn btn--ghost"><Mail size={18} aria-hidden="true" /> Email us</a>
          </div>
        </div>
      </div>

      <div className="container footer__grid">
        <div>
          <Brand />
          <p className="footer__about">
            A community-led organisation teaching the Noble Quran and providing education and humanitarian help to communities in need across Myanmar and Bangladesh, including Rohingya.
          </p>
          <div className="socials">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Iqra Society on Facebook"><Facebook size={18} /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Iqra Society on Instagram"><Instagram size={18} /></a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Iqra Society on WhatsApp"><MessageCircle size={18} /></a>
          </div>
        </div>

        <div>
          <h4>Give</h4>
          <div className="footer__links">
            <Link href="/donate">Donate by PayPal or card</Link>
            <Link href="/donate/quran">Fund Quran education</Link>
            <Link href="/ramadan">Ramadan: Iftar &amp; food support</Link>
            <Link href="/donate/bangladesh">Refugees in Bangladesh</Link>
            <Link href="/donate/myanmar">Communities in Myanmar</Link>
            <Link href="/donate-worldwide">Give from any country</Link>
            <Link href="/donate#how-it-works">How donations work</Link>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <div className="footer__links">
            <Link href="/about">Our story</Link>
            <Link href="/programs">Programs</Link>
            <Link href="/quran-partnership">Quran partnership</Link>
            <Link href="/rohingya-refugees">Rohingya refugee needs</Link>
            <Link href="/impact">Impact</Link>
            <Link href="/newsroom">Newsroom</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4>Contact</h4>
          <div className="footer__contact">
            <a href={`mailto:${SITE.email}`}><Mail size={16} /> {SITE.email}</a>
            <a href={`tel:${SITE.phone}`}><Phone size={16} /> {SITE.phoneDisplay}</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp / Signal</a>
            <a href={SITE.url}><Globe2 size={16} /> iqrasociety.in</a>
            <span><MapPin size={16} /> {SITE.locations.join(' · ')}</span>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <span>&copy; {new Date().getFullYear()} Iqra Society. All rights reserved.</span>
          <span>Donations are processed securely by PayPal.</span>
        </div>
      </div>
    </footer>
  );
}
