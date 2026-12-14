import Link from 'next/link';
import BrandMark from './BrandMark';

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Iqra Society home">
      <BrandMark />
      <span className="brand__text">
        <span className="brand__name">Iqra Society</span>
        <span className="brand__sub">Quran · Education · Humanitarian aid</span>
      </span>
    </Link>
  );
}
