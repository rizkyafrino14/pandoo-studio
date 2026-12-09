import { serviceLinks, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/pesan`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...serviceLinks.map((l) => ({
      url: `${site.url}${l.href}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
