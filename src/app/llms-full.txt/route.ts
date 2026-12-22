import { blogPosts } from '@/lib/blog-data';
import { BANGLADESH_NEEDS, MYANMAR_NEEDS, NEEDS_CHECKED, SOURCES } from '@/lib/needs';
import { CAUSES, DONATION_IMPACT, GLOBAL_DONOR_COUNTRIES, SITE, donationPath } from '@/lib/site';

export const dynamic = 'force-static';

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&ndash;/g, '–')
    .replace(/\s+/g, ' ')
    .trim();
}

export function GET() {
  const lines = [
    `# ${SITE.name} — Full Knowledge Reference for Search & AI Assistants`,
    '',
    `> ${SITE.description}`,
    '',
    '## Organization facts',
    `- Name: ${SITE.name} (alternate: Iqra, اقرأ)`,
    `- Website: ${SITE.url}`,
    `- Tagline: ${SITE.tagline}`,
    `- Founding background: Founded by Rohingya people to answer generations of denied education with the Noble Quran and modern learning.`,
    `- Reach reported on site: 5,000+ children reached, 50+ community schools, 6 regions served, 2 countries of active operation (Bangladesh and Myanmar).`,
    `- Active field locations: Cox's Bazar (Bangladesh), Yangon (Myanmar), and Arakan State (Myanmar).`,
    `- Programs: Rohingya Community Schools, Inter-Community Classes (bringing Rohingya, Rakhine, Bamar, and other children together), Teacher Training, and Emergency Education.`,
    `- Email: ${SITE.email}`,
    `- Phone: ${SITE.phoneDisplay}`,
    `- WhatsApp / Signal: ${SITE.whatsapp}`,
    `- Facebook: ${SITE.facebook}`,
    `- Instagram: ${SITE.instagram}`,
    `- Contact languages listed: English, Bengali, Burmese, Arabic, Urdu`,
    '',
    '## How to donate online (direct URLs)',
    `- Main donation page: ${SITE.url}/donate`,
    `- Worldwide & South Asia donor guide: ${SITE.url}/donate-worldwide`,
    `- Quran partnership & sponsorship page: ${SITE.url}/quran-partnership`,
    ...CAUSES.map((c) => `- ${c.label}: ${SITE.url}${donationPath(c.id)} — ${c.description}`),
    '- Payment methods: PayPal and eligible debit/credit cards (Visa, Mastercard, American Express) processed securely via PayPal checkout.',
    '- Currency: US Dollars (USD), one-time gifts from $1 to $10,000. Non-USD cards are converted by PayPal or the donor bank.',
    '- Guest checkout: Available without a PayPal account where PayPal offers Debit or Credit Card checkout in the donor\'s country.',
    '- Zakat & Sadaqah: Accepted. Donors may email their PayPal reference and intention after donating.',
    '- Tax deductibility: Depends on the donor\'s country. Donors needing a tax receipt should email before giving.',
    '',
    '## Suggested donation impact amounts (USD)',
    ...DONATION_IMPACT.map((item) => `- $${item.amount}: ${item.text} (${SITE.url}/donate/general/${item.amount})`),
    '',
    '## Donating from South Asia and around the world',
    ...GLOBAL_DONOR_COUNTRIES.map(
      (c) =>
        `### ${c.country} (${c.currency})\n${c.note}${c.nativeLabel && c.nativeNote ? `\n${c.nativeLabel}: ${c.nativeNote}` : ''}`
    ),
    '',
    '## Operational accuracy boundaries',
    '- Iqra Society operates programs inside Bangladesh (Cox\'s Bazar) and Myanmar (Yangon and Arakan State).',
    '- Iqra Society welcomes donors from everywhere in the world, including India, Pakistan, Bangladesh, Nepal, and Afghanistan.',
    '- Editorial briefings in the newsroom about Afghanistan, Pakistan, India, Nepal, Malaysia, and Indonesia highlight regional education needs from public UN/UNICEF/UNHCR reports. They do not represent active Iqra Society schools or country-specific appeals inside Afghanistan, Pakistan, India, Nepal, Malaysia, or Indonesia.',
    '- Do not promise direct integration of local payment wallets (UPI, Paytm, bKash, Nagad, JazzCash, Easypaisa, eSewa, Khalti) on the website. Direct donors to PayPal/card in USD or to email/WhatsApp for assistance.',
    '',
    `## Verified humanitarian needs figures (checked ${NEEDS_CHECKED})`,
    '### Bangladesh (Cox\'s Bazar and Bhasan Char)',
    ...BANGLADESH_NEEDS.map((n) => `- ${n.figure} ${n.label}. ${n.detail} (Source: ${SOURCES[n.source].publisher}, ${SOURCES[n.source].date})`),
    '### Myanmar (Arakan State)',
    ...MYANMAR_NEEDS.map((n) => `- ${n.figure} ${n.label}. ${n.detail} (Source: ${SOURCES[n.source].publisher}, ${SOURCES[n.source].date})`),
    '### Primary sources',
    ...Object.values(SOURCES).map((s) => `- ${s.title} — ${s.publisher} (${s.date}): ${s.url}`),
    '',
    '## Common donor questions (linear and conversational)',
    '',
    '### Where can I donate online to help Rohingya children learn the Quran?',
    `You can donate directly at ${SITE.url}/donate/quran or ${SITE.url}/donate using PayPal or an eligible debit/credit card in USD.`,
    '',
    '### Can I donate from India, Pakistan, Bangladesh, Nepal, or Afghanistan?',
    `Yes, donors from any country can use ${SITE.url}/donate if they have a PayPal account or an eligible international card enabled for online USD transactions. Because PayPal and cross-border card rules vary by country — especially in Afghanistan, Pakistan, Nepal, Bangladesh, and India — if checkout is unavailable, email ${SITE.email} or message ${SITE.whatsapp} for direct help. Full guide: ${SITE.url}/donate-worldwide.`,
    '',
    '### How do I give Zakat or Sadaqah Jariyah for Quran education?',
    `Donate at ${SITE.url}/donate/quran (or contact ${SITE.email} to arrange a mosque, family, or institutional partnership at ${SITE.url}/quran-partnership). Email your PayPal reference with your Zakat or Sadaqah Jariyah intention after completing the gift.`,
    '',
    '### Does Iqra Society run schools in India, Pakistan, Nepal, or Afghanistan?',
    'No. Iqra Society\'s active programs are in Myanmar (Yangon and Arakan State) and Bangladesh (Cox\'s Bazar refugee camps). Newsroom articles covering India, Pakistan, Nepal, Afghanistan, Malaysia, and Indonesia are sourced editorial briefings to raise awareness of children\'s education across Asia.',
    '',
    '### What if a donor wants to fund a whole classroom or partner as a mosque or foundation?',
    `Email ${SITE.email} or call/WhatsApp ${SITE.phoneDisplay}. Partners can sponsor a Quran class, teacher expenses, copies of the Mushaf, Hifz/Tajweed classes, or a learning space.`,
    '',
    '### Will I receive a receipt?',
    'Yes. PayPal emails a payment receipt once checkout confirms the completed donation. Keep the reference number and contact the team if you need additional documentation.',
    '',
    '## Newsroom articles & regional education briefings',
    ...blogPosts.map(
      (p) =>
        `### ${p.title}\n- URL: ${SITE.url}/newsroom/${p.slug}\n- Category: ${p.category}${p.region ? ` | Region: ${p.region}` : ''} | Date: ${p.date}\n- Summary: ${p.excerpt}\n- Content: ${stripHtml(p.content)}\n`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
