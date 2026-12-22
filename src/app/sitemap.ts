import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { blogPosts } from '@/lib/blog-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
    ['', 'weekly', 1.0],
    ['/donate', 'monthly', 0.95],
    ['/ramadan', 'weekly', 0.94],
    ['/donate-worldwide', 'monthly', 0.92],
    ['/rohingya-refugees', 'monthly', 0.9],
    ['/quran-partnership', 'monthly', 0.9],
    ['/about', 'monthly', 0.8],
    ['/programs', 'monthly', 0.8],
    ['/newsroom', 'weekly', 0.8],
    ['/impact', 'monthly', 0.7],
    ['/contact', 'yearly', 0.7],
  ];
  return [
    ...pages.map(([path, changeFrequency, priority]) => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority })),
    ...blogPosts.map((p) => ({ url: `${SITE.url}/newsroom/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
