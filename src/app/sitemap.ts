import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { guidePath, nearbyAlternates, nearbyPath, nearbyPlaces } from '@/config/nearby';
import { site } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;
  
  const entries: MetadataRoute.Sitemap = [];

  const pages = [
    '',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-settings'
  ];

  for (const locale of routing.locales) {
    for (const page of pages) {
      entries.push({
        url: `${baseUrl}/${locale}${page}`,
        changeFrequency: 'weekly',
        priority: page === '' ? 1 : 0.5,
      });
    }
    for (const path of [nearbyPath, ...nearbyPlaces.map(({ slug }) => guidePath(slug))]) {
      const alternates = nearbyAlternates(locale, path);
      entries.push({ url: alternates.canonical, alternates: { languages: alternates.languages } });
    }
  }

  return entries;
}
