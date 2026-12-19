import { site, socialLinks } from './site';
import { faqs, packages } from './content';

export function pageMetadata({ title, description, path = '' }) {
  const url = `${site.url}${path}`;
  const image = {
    url: '/images/og-pandoo.png',
    width: 1200,
    height: 630,
    alt: 'Pandoo Studio, studio pengembangan website untuk UMKM dan bisnis lokal',
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: site.name,
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  alternateName: [site.shortName, site.longName],
  inLanguage: 'id-ID',
  publisher: { '@id': `${site.url}/#business` },
};

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#business`,
  name: site.name,
  alternateName: [site.shortName, site.longName],
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: `+${site.whatsapp}`,
  sameAs: socialLinks.map((s) => s.href),
  logo: {
    '@type': 'ImageObject',
    url: `${site.url}/images/logo-pandoo.png`,
    width: 512,
    height: 512,
  },
  image: `${site.url}/images/og-pandoo.png`,
  areaServed: { '@type': 'Country', name: 'Indonesia' },
  priceRange: 'Rp 750.000 - Rp 5.000.000',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Layanan Pembuatan Website',
    itemListElement: packages.map((p) => ({
      '@type': 'Offer',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'IDR',
        [p.prefix ? 'minPrice' : 'price']: Number(p.price.replace(/\D/g, '')),
      },
      itemOffered: { '@type': 'Service', name: `Paket ${p.name}`, description: p.tagline },
    })),
  },
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};
