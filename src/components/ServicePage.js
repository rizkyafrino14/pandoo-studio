import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import JsonLd from './JsonLd';
import { launch, packageMessage, packages, specRows } from '@/lib/content';
import { serviceLinks, site, waLink } from '@/lib/site';

export default function ServicePage({ path, crumb, title, intro, packageIndex, sections, audience }) {
  const pkg = packages[packageIndex];
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: site.url },
      { '@type': 'ListItem', position: 2, name: crumb, item: `${site.url}${path}` },
    ],
  };

  return (
    <article>
      <JsonLd data={breadcrumb} />
      <header className="night py-16 sm:py-24">
        <div className="backdrop-grid" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link href="/" className="underline">Beranda</Link> / <span aria-current="page">{crumb}</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-6xl">{title}</h1>
          <p className="lead max-w-2xl">{intro}</p>
          <a href={waLink(packageMessage(pkg))} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10">
            Konsultasi Gratis via WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="section">
        <div className="container-page grid gap-16 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-12">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">{s.heading}</h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{s.text}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">Cocok untuk siapa?</h2>
              <ul className="mt-5 border-t border-line">
                {audience.map((a) => (
                  <li key={a} className="border-b border-line py-4">{a}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="self-start rounded-2xl bg-ink p-7 text-white lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold">Paket {pkg.name}</h2>
            <p className="mt-4 text-4xl font-semibold tracking-[-0.04em]">
              {pkg.prefix && <span className="block text-sm font-normal tracking-normal text-white/60">{pkg.prefix}</span>}
              {pkg.price}
            </p>
            {pkg.normalPrice && (
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                Normal <s>{pkg.normalPrice}</s>. {launch.note}
              </p>
            )}
            <dl className="mt-6">
              {specRows.map(([key, label]) => (
                <div key={key} className="border-t border-white/15 py-3">
                  <dt className="text-xs text-white/60">{label}</dt>
                  <dd className="mt-1 text-sm">{pkg.specs[key]}</dd>
                </div>
              ))}
            </dl>
            <Link href="/#harga" className="text-link mt-4 hover:text-accent-soft">Bandingkan semua paket</Link>
          </aside>
        </div>
      </div>

      <nav aria-label="Layanan lainnya" className="border-t border-line py-12">
        <ul className="container-page flex flex-wrap gap-x-10 gap-y-4">
          {serviceLinks
            .filter((l) => l.href !== path)
            .map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-link">
                  {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </article>
  );
}
