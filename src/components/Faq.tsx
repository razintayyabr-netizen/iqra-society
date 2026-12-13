import JsonLd from './JsonLd';

export type QA = { q: string; a: string };

export default function Faq({ items }: { items: QA[] }) {
  return (
    <>
      <div className="faq">
        {items.map((it) => (
          <details key={it.q}>
            <summary>{it.q}</summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((it) => ({
            '@type': 'Question',
            name: it.q,
            acceptedAnswer: { '@type': 'Answer', text: it.a },
          })),
        }}
      />
    </>
  );
}
