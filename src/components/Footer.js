import Link from 'next/link';
import Logo from './Logo';
import { articleLinks, defaultWaMessage, navLinks, serviceLinks, site, socialLinks, waLink } from '@/lib/site';

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <p className="font-semibold text-white">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    // Padding bawah ekstra agar tombol WhatsApp melayang tidak menutupi teks di HP.
    <footer className="bg-ink pt-20 pb-24 text-sm text-white/60">
      <div className="container-page">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm leading-relaxed">{site.description}</p>
            <ul className="mt-6 space-y-2 text-white">
              <li>
                <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="text-link">
                  WhatsApp {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-link">{site.email}</a>
              </li>
            </ul>
            <p className="mt-7 font-semibold text-white">Media sosial @PandooStudio</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} PandooStudio`}
                    className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-4 text-white transition-colors hover:border-accent hover:bg-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <LinkColumn title="Navigasi" links={navLinks} />
          <div className="space-y-10">
            <LinkColumn
              title="Layanan"
              links={[...serviceLinks, { href: '/pesan', label: 'Pesan Website' }]}
            />
            <LinkColumn
              title="Artikel"
              links={[...articleLinks.slice(0, 3), { href: '/artikel', label: 'Lihat semua artikel' }]}
            />
          </div>
          <div>
            <p className="font-semibold text-white">Pembayaran</p>
            <ul className="mt-5 space-y-3 leading-relaxed">
              <li>Transfer BCA, Mandiri, BRI, BNI, SeaBank</li>
              <li>QRIS (All Payment)</li>
              <li>GoPay, OVO, DANA, ShopeePay</li>
              <li>DP 50%, pelunasan 50%</li>
            </ul>
          </div>
        </div>
        <p className="mt-16 border-t border-white/10 pt-6">
          © {new Date().getFullYear()} {site.name} · {site.longName}
        </p>
      </div>
    </footer>
  );
}
