import Image from 'next/image';

export default function BrandMark({ className = 'brand__mark' }: { className?: string }) {
  return (
    <Image
      src="/brand/iqra-calligraphy.webp"
      width={480}
      height={296}
      className={className}
      alt=""
      unoptimized
      priority
    />
  );
}
