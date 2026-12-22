import Link from 'next/link';
import Image from 'next/image';
import BrandMark from './BrandMark';

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Iqra Society home">
      <span className="brand__lockup">
        <BrandMark />
        <span className="brand__text">
          <Image src="/brand/iqra-wordmark.webp" width={420} height={78} alt="Iqra Society" className="brand__wordmark" unoptimized priority />
          <span className="brand__sub">Quran · Education · Humanitarian aid</span>
        </span>
      </span>
    </Link>
  );
}
