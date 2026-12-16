import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import DemoFrame from './DemoFrame';
import { packages } from '@/lib/content';
import { waLink } from '@/lib/site';

const poin = ['Domain & hosting tahun pertama', 'Rapi dibuka dari HP', 'Bayar bertahap, DP 50%'];

// Kartu promosi Pandoo sendiri. Harga mengikuti paket Landing Page di content.js.
export default function PromoPandoo({ className = '' }) {
  const paket = packages.find((p) => p.id === 'landing');

  return (
    <aside aria-label="Promosi Pandoo Studio" className={`night rounded-3xl border border-white/10 shadow-[0_24px_60px_-28px_rgb(61_90_254/0.55)] ${className}`}>
      <div className="backdrop-grid" />
      <div aria-hidden="true" className="absolute -top-24 -right-20 -z-10 size-64 rounded-full bg-accent/40 blur-3xl" />

      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-panel">
          <div aria-hidden="true" className="flex items-center gap-1.5 px-3 py-2">
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/25" />
            <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white/10 px-2 py-0.5 text-[0.6875rem] text-white/70">
              <span className="size-1.5 shrink-0 rounded-full bg-live" />
              <span className="truncate">usahaanda.com</span>
            </span>
          </div>
          <DemoFrame id="kopi-senja" title="Contoh website buatan Pandoo Studio" auto eager={false} className="aspect-2/1" />
        </div>
      </div>

      <div className="p-6 pt-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent-soft uppercase">Dari Pandoo Studio</p>
        <p className="mt-2 text-2xl leading-[1.18] font-bold tracking-[-0.03em] text-balance">
          Punya usaha? Biar pelanggan gampang <span className="text-accent-soft">menemukan Anda.</span>
        </p>

        <div className="mt-4 flex items-end justify-between gap-3 border-y border-white/10 py-3">
          <div>
            <p className="text-xs text-white/55">Website jadi, mulai</p>
            <p className="mt-0.5 text-2xl font-bold tracking-[-0.02em] tabular-nums">{paket.price}</p>
          </div>
          {paket.normalPrice && (
            <p className="pb-1 text-sm text-white/45 tabular-nums">
              <span className="sr-only">Harga normal </span>
              <s>{paket.normalPrice}</s>
            </p>
          )}
        </div>

        <ul className="mt-4 space-y-2 text-sm text-white/75">
          {poin.map((p) => (
            <li key={p} className="flex items-center gap-2.5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-live/15 text-live">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-2">
          <a href={waLink('Halo Pandoo Studio, saya lihat promo di halaman artikel dan mau tanya soal website.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary min-h-12">
            Chat via WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <Link href="/portofolio" className="btn btn-ghost min-h-12">
            Lihat contoh desain
          </Link>
        </div>
      </div>
    </aside>
  );
}
