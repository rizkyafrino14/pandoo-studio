import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import JsonLd from './JsonLd';
import { defaultWaMessage, site, waLink } from '@/lib/site';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Kerangka artikel: header gelap, foto sampul, isi (children), kredit foto, dan ajakan memesan.
export default function ArticleLayout({ path, title, description, intro, published, cover, credit, children }) {
  const url = `${site.url}${path}`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished: published,
    dateModified: published,
    inLanguage: 'id-ID',
    mainEntityOfPage: url,
    image: `${site.url}${cover.src}`,
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${site.url}/artikel` },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  };

  return (
    <article>
      <JsonLd data={article} />
      <JsonLd data={breadcrumb} />

      <header className="night py-16 sm:py-24">
        <div className="backdrop-grid" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link href="/" className="underline">Beranda</Link> /{' '}
            <Link href="/artikel" className="underline">Artikel</Link>
          </nav>
          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-6xl">{title}</h1>
          <p className="lead max-w-2xl">{intro}</p>
          <p className="mt-6 text-sm text-white/55">
            Oleh {site.name} · <time dateTime={published}>{formatDate(published)}</time>
          </p>
        </div>
      </header>

      <div className="section">
        <div className="container-page">
          <figure className="mb-16 max-w-4xl">
            <img
              src={cover.src}
              width="1600"
              height="900"
              alt={cover.alt}
              fetchPriority="high"
              className="aspect-video w-full rounded-2xl object-cover"
            />
          </figure>

          {children}

          {credit && <p className="mt-16 max-w-2xl text-xs leading-relaxed text-muted">{credit}</p>}

          <aside className="mt-8 max-w-2xl rounded-2xl bg-ink p-8 text-white">
            <h2 className="text-xl font-semibold">Ingin melihat contohnya dulu?</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Pilih desain yang paling mendekati usaha Anda. Setelah itu kami hubungi untuk membahas arah websitenya. Konsultasi awal gratis.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pesan" className="btn btn-primary">
                Pilih Desain & Pesan <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Konsultasi via WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
