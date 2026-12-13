import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: 'Iqra Society',
    description: SITE.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf8f1',
    theme_color: '#05231a',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
