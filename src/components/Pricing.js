import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { addOns, extraPackageMessage, extraPackages, launch, maintenanceMessage, maintenancePlans, packages, specRows } from '@/lib/content';
import { waLink } from '@/lib/site';

// Satu markup untuk dua tampilan: bertumpuk di HP, tabel sejajar (CSS subgrid) di desktop.
export default function Pricing() {
  const rows = specRows.length + 2; // judul + baris spesifikasi + tombol

  return (
    <>
      {launch.active && (
        <p className="mx-auto mt-8 max-w-2xl rounded-xl border border-accent/25 bg-accent/5 px-5 py-4 text-center text-sm font-medium">
          {launch.note}
        </p>
      )}
      <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-y-0">
        {packages.map((p) => {
          const dark = Boolean(p.badge);
          const rule = dark ? 'border-white/15' : 'border-line';
          const soft = dark ? 'text-white/60' : 'text-muted';
          return (
            <article
              data-reveal
              key={p.name}
              style={{ '--rows': `span ${rows}` }}
              className={`flex flex-col px-6 py-8 lg:grid lg:grid-rows-subgrid lg:[grid-row:var(--rows)] rounded-2xl lg:gap-0 lg:px-8 ${
                dark ? 'bg-ink text-white shadow-[0_30px_80px_-30px_rgb(61_90_254/0.8)] ring-2 ring-accent' : 'border border-line bg-white'
              }`}
            >
              <header className="pb-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.badge && <p className="rounded-full bg-accent px-3 py-1 text-xs font-semibold">{p.badge}</p>}
                </div>
                <p className={`mt-2 text-sm leading-relaxed ${soft}`}>{p.tagline}</p>
                <p className="mt-8">
                  <span className={`block h-5 text-sm ${soft}`}>
                    {p.prefix}
                    {p.normalPrice && (
                      <>
                        {p.prefix && ' · '}
                        Normal <s>{p.normalPrice}</s>
                      </>
                    )}
                  </span>
                  <span className="text-4xl font-bold tracking-[-0.04em] whitespace-nowrap tabular-nums lg:text-3xl xl:text-[2.6rem]">
                    {p.price}
                  </span>
                </p>
                <p className={`mt-2 text-xs ${soft}`}>Sekali bayar, domain & hosting tahun pertama termasuk</p>
              </header>
              {specRows.map(([key, label]) => (
                <dl key={key} className={`border-t py-3.5 ${rule}`}>
                  <dt className={`text-xs ${soft}`}>{label}</dt>
                  <dd className="mt-1 text-sm font-medium">{p.specs[key]}</dd>
                </dl>
              ))}
              <div className={`border-t pt-6 ${rule}`}>
                <Link
                  href={`/pesan?paket=${p.id}`}
                  className={`btn w-full ${dark ? 'btn-primary' : 'btn-outline'}`}
                >
                  <span>
                    Pilih paket<span className="sr-only"> {p.name}</span>
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-20">
        <h3 className="text-2xl font-bold tracking-[-0.03em]">Paket lain untuk kebutuhan berbeda</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Lebih ringkas, atau lebih lengkap dari tiga paket di atas. Pemesanan lewat WhatsApp.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {extraPackages.map((p) => (
            <article data-reveal key={p.id} className="flex flex-col rounded-2xl border border-line bg-white px-6 py-8">
              <h4 className="text-lg font-semibold">{p.name}</h4>
              <p className="mt-1 text-sm text-muted lg:min-h-20">{p.tagline}</p>
              <p className="mt-6">
                <span className="block h-5 text-sm text-muted">
                  {p.prefix}
                  {p.normalPrice && (
                    <>
                      {p.prefix && ' · '}
                      Normal <s>{p.normalPrice}</s>
                    </>
                  )}
                </span>
                <span className="text-2xl font-bold tracking-[-0.04em] whitespace-nowrap tabular-nums">{p.price}</span>
              </p>
              <ul className="mt-6 flex-1 divide-y divide-line text-sm">
                {p.items.map((item) => (
                  <li key={item} className="py-3">{item}</li>
                ))}
              </ul>
              <a href={waLink(extraPackageMessage(p))} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6 w-full">
                Tanya paket<span className="sr-only"> {p.name}</span>
              </a>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <h3 className="text-2xl font-bold tracking-[-0.03em]">Perawatan bulanan setelah website online</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Opsional. Website tetap aktif, aman, dan terus diperbarui tanpa Anda harus mengurusnya sendiri. Bisa berhenti kapan saja. Bayar 12 bulan sekaligus, gratis 2 bulan.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {maintenancePlans.map((m) => {
            const dark = Boolean(m.badge);
            const soft = dark ? 'text-white/60' : 'text-muted';
            return (
              <article
                data-reveal
                key={m.id}
                className={`flex flex-col rounded-2xl px-6 py-8 ${dark ? 'bg-ink text-white ring-2 ring-accent' : 'border border-line bg-white'}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-semibold">{m.name}</h4>
                  {m.badge && <p className="rounded-full bg-accent px-3 py-1 text-xs font-semibold">{m.badge}</p>}
                </div>
                <p className={`mt-1 text-sm lg:min-h-10 ${soft}`}>{m.note}</p>
                <p className="mt-6 text-3xl font-bold tracking-[-0.04em] tabular-nums">
                  {m.price}
                  <span className={`ml-1 text-sm font-normal tracking-normal ${soft}`}>/ bulan</span>
                </p>
                <ul className={`mt-6 flex-1 divide-y text-sm ${dark ? 'divide-white/15' : 'divide-line'}`}>
                  {m.items.map((item) => (
                    <li key={item} className="py-3">{item}</li>
                  ))}
                </ul>
                <a
                  href={waLink(maintenanceMessage(m))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn mt-6 w-full ${dark ? 'btn-primary' : 'btn-outline'}`}
                >
                  Tanya paket {m.name}
                </a>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_2fr]">
        <h3 className="text-lg font-semibold">Layanan tambahan</h3>
        <dl data-reveal className="border-t border-line">
          {addOns.map(([name, price]) => (
            <div key={name} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line py-4 text-sm">
              <dt>{name}</dt>
              <dd className="font-semibold tabular-nums">{price}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
