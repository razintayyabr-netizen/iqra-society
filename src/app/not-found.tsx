import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '60vh', display: 'grid', alignItems: 'center' }}>
      <div className="container center">
        <span className="eyebrow">404</span>
        <h1>This page could not be found.</h1>
        <p className="lead" style={{ margin: '1rem auto 2rem' }}>It may have moved. You can still help a Rohingya child learn today.</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link href="/" className="btn btn--ghost">Go home</Link>
          <Link href="/donate" className="btn btn--gold">Donate</Link>
        </div>
      </div>
    </section>
  );
}
