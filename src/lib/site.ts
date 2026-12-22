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

export type CauseId = 'general' | 'quran' | 'bangladesh' | 'myanmar' | 'ramadan';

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
    id: 'ramadan',
    label: 'Ramadan: Iftar & food support',
    short: 'Ramadan',
    description: 'Support the upcoming Ramadan initiative, including Iftar and essential food assistance. Contact us first to confirm any restricted gift or institutional funding arrangement.',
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

export const DONATION_IMPACT: { amount: string; text: string }[] = [
  { amount: '5', text: 'Provides Quran learning materials for one child for a month' },
  { amount: '10', text: 'Supplies notebooks, pens, and textbooks for a student' },
  { amount: '25', text: 'Covers a complete school kit with Islamic & modern materials' },
  { amount: '50', text: "Funds a volunteer teacher's monthly expenses" },
  { amount: '100', text: 'Feeds and educates 10 orphaned children for a week' },
  { amount: '250', text: 'Establishes a new temporary classroom in a conflict zone' },
];

export type DonorCountryGuide = {
  id: string;
  country: string;
  currency: string;
  note: string;
  nativeLabel?: string;
  lang?: string;
  dir?: 'rtl' | 'ltr';
  nativeNote?: string;
};

export const GLOBAL_DONOR_COUNTRIES: DonorCountryGuide[] = [
  {
    id: 'india',
    country: 'India',
    currency: 'INR → USD',
    note: 'Donors in India can give online in USD if their PayPal account or bank enables international online card payments. If checkout is declined, message us on WhatsApp or email before trying again.',
    nativeLabel: 'भारत से दान',
    lang: 'hi',
    dir: 'ltr',
    nativeNote: 'PayPal या अंतरराष्ट्रीय कार्ड (USD) से ऑनलाइन दान करें, या सहायता के लिए WhatsApp/ईमेल करें।',
  },
  {
    id: 'pakistan',
    country: 'Pakistan',
    currency: 'PKR → USD',
    note: 'Donors in Pakistan can use an eligible international debit or credit card where PayPal guest card checkout is supported, or contact our team on WhatsApp or email for guidance.',
    nativeLabel: 'پاکستان سے عطیہ',
    lang: 'ur',
    dir: 'rtl',
    nativeNote: 'بین الاقوامی ڈیبٹ یا کریڈٹ کارڈ (USD) سے عطیہ دیں یا مدد کے لیے واٹس ایپ / ای میل کریں۔',
  },
  {
    id: 'bangladesh',
    country: 'Bangladesh',
    currency: 'BDT → USD',
    note: "Iqra Society actively supports Rohingya refugee education in Cox's Bazar, Bangladesh. Donors can give online in USD using an eligible international card or reach our team directly by phone, WhatsApp, or email.",
    nativeLabel: 'বাংলাদেশ থেকে দান',
    lang: 'bn',
    dir: 'ltr',
    nativeNote: 'আন্তর্জাতিক কার্ড (USD) দিয়ে অনলাইনে দান করুন অথবা সরাসরি ফোন, WhatsApp বা ইমেইলে যোগাযোগ করুন।',
  },
  {
    id: 'nepal',
    country: 'Nepal',
    currency: 'NPR → USD',
    note: 'Donors in Nepal with an eligible USD-enabled international card or PayPal account can donate online. If your local card does not support cross-border USD payments, contact us directly.',
    nativeLabel: 'नेपालबाट दान',
    lang: 'ne',
    dir: 'ltr',
    nativeNote: 'USD चल्ने अन्तर्राष्ट्रिय कार्ड वा PayPal बाट दान गर्नुहोस्, वा सहायताको लागि WhatsApp/इमेल गर्नुहोस्।',
  },
  {
    id: 'afghanistan',
    country: 'Afghanistan',
    currency: 'AFN → USD',
    note: 'Because international PayPal and card availability is limited inside Afghanistan, donors inside the country or Afghan families abroad with international cards or PayPal are encouraged to email or WhatsApp us if online checkout is unavailable.',
    nativeLabel: 'مرسته له افغانستان څخه / کمک از افغانستان',
    lang: 'ps',
    dir: 'rtl',
    nativeNote: 'که PayPal یا نړیوال کارت کار نه کوي، مهرباني وکړئ د WhatsApp یا ایمیل له لارې له موږ سره اړیکه ونیسئ.',
  },
  {
    id: 'worldwide',
    country: 'Worldwide & Diaspora',
    currency: 'GBP, EUR, CAD, AED, SAR, MYR, IDR, AUD → USD',
    note: 'Supporters across the UK, USA, Canada, Europe, Gulf countries, Malaysia, Indonesia, Australia, and beyond can donate directly with PayPal or major Visa, Mastercard, and American Express cards. Your bank or PayPal converts automatically to USD.',
    nativeLabel: 'تبرع من أي مكان في العالم',
    lang: 'ar',
    dir: 'rtl',
    nativeNote: 'ساهم في تعليم القرآن الكريم ومساعدة الأسر المحتاجة عبر PayPal أو البطاقة البنكية من أي دولة.',
  },
];

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Our Story' },
  { href: '/programs', label: 'Programs' },
  { href: '/quran-partnership', label: 'Quran Partnership' },
  { href: '/ramadan', label: 'Ramadan' },
  { href: '/rohingya-refugees', label: 'Rohingya Refugees' },
  { href: '/newsroom', label: 'Newsroom' },
  { href: '/contact', label: 'Contact' },
];
