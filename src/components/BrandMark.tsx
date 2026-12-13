export default function BrandMark({ className = 'brand__mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="40" height="40" rx="10" fill="#0f4534" />
      <path d="M24 7l4.9 12.1L41 24l-12.1 4.9L24 41l-4.9-12.1L7 24l12.1-4.9z" fill="none" stroke="#d9b84a" strokeWidth="1.6" />
      <path d="M16 18.5c2.7-1 5.4-.9 8 .6 2.6-1.5 5.3-1.6 8-.6v12c-2.7-1-5.4-.9-8 .6-2.6-1.5-5.3-1.6-8-.6z" fill="#fbf8f1" />
      <path d="M24 19.1v12" stroke="#0f4534" strokeWidth="1.2" />
    </svg>
  );
}
