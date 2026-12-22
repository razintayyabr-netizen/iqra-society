import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: SITE.name,
    short_name: 'Iqra Society',
    description: SITE.description,
    lang: 'en',
    categories: ['nonprofit', 'education', 'charity'],
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf8f1',
    theme_color: '#05231a',
    icons: [
      { src: '/icon.png', sizes: '256x256', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png', purpose: 'any' },
    ],
  };
}
