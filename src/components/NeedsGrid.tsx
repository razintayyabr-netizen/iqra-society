import { SOURCES, type Need } from '@/lib/needs';

export default function NeedsGrid({ needs }: { needs: Need[] }) {
  return (
    <div className="grid grid--3">
      {needs.map((n) => {
        const s = SOURCES[n.source];
        return (
          <article className="need" key={n.label}>
            <span className="need__fig">{n.figure}</span>
            <span className="need__label">{n.label}</span>
            <p className="need__detail">{n.detail}</p>
            <span className="need__src">
              Source:{' '}
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.publisher}, {s.date}
              </a>
            </span>
          </article>
        );
      })}
    </div>
  );
}
