import { articleLinks, serviceLinks, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/pesan`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/portofolio`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    ...serviceLinks.map((l) => ({
      url: `${site.url}${l.href}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    { url: `${site.url}/artikel`, lastModified: new Date('2026-12-14'), changeFrequency: 'monthly', priority: 0.6 },
    ...articleLinks.map((l) => ({
      url: `${site.url}${l.href}`,
      lastModified: new Date(l.date),
      changeFrequency: 'yearly',
      priority: 0.6,
    })),
  ];
}
