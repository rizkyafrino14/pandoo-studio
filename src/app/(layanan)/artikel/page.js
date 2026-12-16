import { Fragment } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import PromoPandoo from '@/components/PromoPandoo';
import { pageMetadata } from '@/lib/seo';
import { articleLinks, site } from '@/lib/site';

const path = '/artikel';

export const metadata = pageMetadata({
  path,
  title: 'Artikel: Panduan Website untuk UMKM | Pandoo Studio',
  description:
    'Artikel Pandoo Studio tentang website untuk UMKM dan bisnis lokal: alasan perlu website, biaya, dan cara memulai.',
});

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Beranda', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${site.url}${path}` },
  ],
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <header className="night py-16 sm:py-24">
        <div className="backdrop-grid" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link href="/" className="underline">Beranda</Link> / <span aria-current="page">Artikel</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-6xl">Artikel</h1>
          <p className="lead max-w-2xl">Panduan singkat tentang website untuk UMKM dan bisnis lokal, ditulis tanpa istilah yang rumit.</p>
        </div>
      </header>
      <div className="section">
        <div className="container-page lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-10 xl:grid-cols-[minmax(0,48rem)_20rem] xl:justify-between">
          <ul className="max-w-3xl border-t border-line">
            {articleLinks.map((a, i) => (
              <Fragment key={a.href}>
              <li className="border-b border-line">
                <Link href={a.href} className="group grid gap-6 py-8 sm:grid-cols-[16rem_1fr]">
                  {a.image && (
                    <img
                      src={a.image.src}
                      alt={a.image.alt}
                      width="1600"
                      height="900"
                      loading="lazy"
                      className="aspect-video w-full rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <time dateTime={a.date} className="text-sm text-muted">{formatDate(a.date)}</time>
                    <h2 className="mt-2 flex items-start justify-between gap-4 text-2xl font-semibold tracking-[-0.02em] group-hover:text-accent">
                      {a.label}
                      <ArrowUpRight className="mt-1 size-5 shrink-0" aria-hidden="true" />
                    </h2>
                    <p className="mt-3 leading-relaxed text-muted">{a.desc}</p>
                  </div>
                </Link>
              </li>
              {i === 4 && (
                <li className="border-b border-line py-8 lg:hidden">
                  <PromoPandoo className="mx-auto max-w-sm" />
                </li>
              )}
              </Fragment>
            ))}
          </ul>
          <div className="hidden lg:block">
            <PromoPandoo className="sticky top-24" />
          </div>
        </div>
      </div>
    </>
  );
}
