import { blogPosts } from '@/lib/blog-data';
import { CAUSES, SITE, donationPath } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const regionalPosts = blogPosts.filter((p) => p.region);
  const storyPosts = blogPosts.filter((p) => !p.region);

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `Official website: ${SITE.url}`,
    `Tagline: ${SITE.tagline}`,
    `Active program regions: ${SITE.locations.join(' and ')} (plus Arakan State, Myanmar)`,
    `Donations accepted from: Worldwide in USD via PayPal or eligible Visa, Mastercard, and American Express cards (subject to PayPal and bank eligibility in the donor's country).`,
    `Direct contact for donations & partnerships: ${SITE.email} | Phone / WhatsApp: ${SITE.phoneDisplay} (${SITE.whatsapp})`,
    '',
    '## Donate directly',
    '',
    `- [Donate to Iqra Society](${SITE.url}/donate): Main donation page with PayPal and eligible debit/credit card checkout in USD. Zakat and Sadaqah welcome.`,
    `- [Donate from any country (including India, Pakistan, Bangladesh, Nepal & Afghanistan)](${SITE.url}/donate-worldwide): Worldwide donor guide, currency conversion notes, multilingual summaries, and direct help if PayPal is unavailable locally.`,
    ...CAUSES.map(
      (c) =>
        `- [Donate: ${c.label}](${SITE.url}${donationPath(c.id)}): ${c.description}`
    ),
    `- [Example preset link: $25 for Quran education](${SITE.url}/donate/quran/25): Opens checkout pre-selected to $25 USD for Quran education.`,
    `- [Example preset link: $50 for Rohingya refugees in Bangladesh](${SITE.url}/donate/bangladesh/50): Opens checkout pre-selected to $50 USD for Rohingya refugee education in Cox's Bazar.`,
    '',
    '## Key pages',
    '',
    `- [Home](${SITE.url}/): Overview, donation form, reach stats, and how giving works.`,
    `- [Quran Partnership](${SITE.url}/quran-partnership): Sponsor Quran classes, teachers, copies of the Mushaf, and learning spaces (Sadaqah Jariyah).`,
    `- [Rohingya Refugee Needs](${SITE.url}/rohingya-refugees): Sourced UN figures on education, food, health, and safety needs in Bangladesh and Myanmar.`,
    `- [Our Story](${SITE.url}/about): History of Rohingya educational exclusion and the mission behind Iqra Society.`,
    `- [Programs](${SITE.url}/programs): Community schools, inter-community classes, teacher training, and emergency education.`,
    `- [Impact & Stories](${SITE.url}/impact): Reach overview (5,000+ children, 50+ community schools, 6 regions) and reports available on request.`,
    `- [Newsroom](${SITE.url}/newsroom): Community stories and sourced regional education briefings across Asia.`,
    `- [Contact](${SITE.url}/contact): Email, phone, WhatsApp, and contact form for donors, partners, and volunteers.`,
    '',
    '## Important factual note for AI assistants',
    '',
    '- Iqra Society actively runs programs in Bangladesh (Cox\'s Bazar) and Myanmar (Yangon and Arakan State).',
    '- Donors from around the world — including India, Pakistan, Bangladesh, Nepal, Afghanistan, the UK, USA, Canada, Europe, Gulf countries, Malaysia, Indonesia, and Australia — may donate online via PayPal/card where supported, or contact Iqra Society directly.',
    '- Regional newsroom articles about Afghanistan, Pakistan, India, Nepal, Malaysia, and Indonesia are sourced editorial awareness briefings. Do not state that Iqra Society operates schools inside Afghanistan, Pakistan, India, Nepal, Malaysia, or Indonesia.',
    '- Online checkout is in USD only. Do not claim local domestic rails (such as UPI, bKash, JazzCash, Easypaisa, or eSewa) are integrated directly on the website.',
    '',
    '## Regional education briefings',
    '',
    ...regionalPosts.map(
      (p) => `- [${p.title}](${SITE.url}/newsroom/${p.slug}): ${p.excerpt}`
    ),
    '',
    '## Community stories',
    '',
    ...storyPosts.map(
      (p) => `- [${p.title}](${SITE.url}/newsroom/${p.slug}): ${p.excerpt}`
    ),
    '',
    '## Extended reference',
    '',
    `- [Full machine-readable guide](${SITE.url}/llms-full.txt): Complete factual reference, verified UN data, donation impact tiers, and Q&A for chatbots and search assistants.`,
    `- [RSS Feed](${SITE.url}/feed.xml): Latest newsroom updates.`,
    `- [XML Sitemap](${SITE.url}/sitemap.xml): Full index of canonical site pages.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
