export const SITE = {
  name: 'Iqra Society',
  url: 'https://iqrasociety.in',
  tagline: 'Guiding with Faith. Educating for the Future.',
  description:
    'Iqra Society is a community-led organisation teaching the Noble Quran and providing education and humanitarian help to communities in need across Myanmar and Bangladesh, including Rohingya. Donate by PayPal or card, or partner with us on Quran education.',
  email: 'iqrasociety07@gmail.com',
  phone: '+8801869625767',
  phoneDisplay: '+88 01869 625767',
  whatsapp: 'https://wa.me/8801869625767',
  facebook: 'https://www.facebook.com/profile.php?id=61585761923472',
  instagram: 'https://www.instagram.com/iqr.asociety',
  locations: ["Cox's Bazar, Bangladesh", 'Yangon, Myanmar'],
};

export const mailto = (subject: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export type CauseId = 'general' | 'quran' | 'bangladesh' | 'myanmar';

export function isDonationAmount(amount: string): boolean {
  return /^\d+(?:\.\d{1,2})?$/.test(amount) && Number(amount) >= 1 && Number(amount) <= 10000;
}

/** A compact share URL; the destination always presents the donor with checkout first. */
export function donationPath(cause: CauseId, amount?: string): string {
  const base = `/donate/${cause}`;
  return amount && isDonationAmount(amount) ? `${base}/${Number(amount)}` : base;
}

export const CAUSES: { id: CauseId; label: string; short: string; description: string }[] = [
  {
    id: 'general',
    label: 'Where it is needed most',
    short: 'Most needed',
    description: 'Lets our team direct your gift to the most urgent need, in any community we serve.',
  },
  {
    id: 'quran',
    label: 'Quran education',
    short: 'Quran',
    description: 'Quran classes, copies of the Mushaf, teacher support and learning spaces for children who need them.',
  },
  {
    id: 'bangladesh',
    label: "Rohingya refugees in Bangladesh",
    short: 'Bangladesh',
    description: "Education and support for Rohingya refugee children in the Cox's Bazar camps.",
  },
  {
    id: 'myanmar',
    label: 'Communities in Myanmar',
    short: 'Myanmar',
    description: 'Learning and support for Rohingya and other communities inside Myanmar.',
  },
];

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Our Story' },
  { href: '/programs', label: 'Programs' },
  { href: '/quran-partnership', label: 'Quran Partnership' },
  { href: '/rohingya-refugees', label: 'Rohingya Refugees' },
  { href: '/newsroom', label: 'Newsroom' },
  { href: '/contact', label: 'Contact' },
];
