import Link from 'next/link';
import type { ReactNode } from 'react';
import JsonLd from './JsonLd';
import { SITE } from '@/lib/site';

type Props = { eyebrow?: string; title: ReactNode; lead?: ReactNode; crumbs?: { href: string; label: string }[]; children?: ReactNode };

export default function PageHero({ eyebrow, title, lead, crumbs, children }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        {crumbs && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href}>
                <span aria-hidden="true">/ </span>
                <Link href={c.href}>{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="fade-up">{title}</h1>
        {lead && <p className="lead fade-up d1">{lead}</p>}
        {children}
      </div>
      {crumbs && crumbs.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
              ...crumbs.map((c, i) => ({
                '@type': 'ListItem',
                position: i + 2,
                name: c.label,
                item: `${SITE.url}${c.href}`,
              })),
            ],
          }}
        />
      )}
    </section>
  );
}
