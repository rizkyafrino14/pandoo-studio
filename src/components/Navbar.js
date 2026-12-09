'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronDown, FileText, HelpCircle, Layers, Menu, Send, Users, Wallet, X } from 'lucide-react';
import Logo from './Logo';
import { packages } from '@/lib/content';
import { articleLinks, navMenu, site } from '@/lib/site';

const icons = { users: Users, wallet: Wallet, help: HelpCircle, file: FileText, book: BookOpen, layers: Layers, send: Send };

// Kartu pratinjau di kolom kanan menu. Isinya mengikuti alur, artikel, dan paket yang memang ada di situs.
function Preview({ data }) {
  const pkg = data.kind === 'paket' ? packages[data.package] : null;
  const latest = articleLinks[0];
  const photo = latest?.image;
  const latestDate = latest && new Date(latest.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <div>
      <div className="relative min-h-56 overflow-hidden rounded-3xl bg-gradient-to-b from-[#eef1ff] to-[#6f8cf0] p-6 max-xl:p-4">
        {data.kind === 'artikel' && photo && (
          <>
            <img src={photo.src} alt="" width="1600" height="900" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden="true" />
            <div className="relative flex h-full min-h-48 flex-col justify-end text-white">
              <p className="text-xs font-medium text-white/75">Artikel · {latestDate}</p>
              <p className="mt-1.5 text-lg leading-snug font-bold tracking-[-0.02em]">{latest.title}</p>
            </div>
          </>
        )}
        {data.kind === 'alur' && (
          <ol className="space-y-3 text-ink">
            {['Pilih contoh desain', 'Kami hubungi untuk membahas arah', 'Website dikerjakan dan online'].map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-semibold shadow-lg shadow-black/10">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs text-white">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        )}
        {pkg && (
          <div className="rounded-2xl bg-white p-5 text-ink shadow-xl shadow-black/10">
            <p className="text-xs font-medium text-muted">Paket {pkg.name}</p>
            <p className="mt-1 text-3xl font-bold tracking-[-0.04em] whitespace-nowrap max-xl:text-2xl">
              {pkg.prefix && <span className="mr-1.5 text-sm font-medium tracking-normal text-muted">{pkg.prefix}</span>}
              {pkg.price}
            </p>
            {pkg.normalPrice && (
              <p className="mt-1 text-xs text-muted">
                Normal <s>{pkg.normalPrice}</s> · harga perkenalan
              </p>
            )}
            <dl className="mt-4 space-y-2 border-t border-line pt-3 text-xs">
              {[
                ['Halaman', pkg.specs.pages],
                ['Pengerjaan', pkg.specs.duration],
                ['Domain', 'Gratis 1 tahun'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
      {data.title && (
        <>
          <p className="mt-5 font-semibold text-white">{data.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/60">{data.text}</p>
        </>
      )}
      {pkg && (
        <>
          <p className="mt-5 font-semibold text-white">{pkg.tagline}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/60">Pembayaran bertahap: DP 50%, pelunasan setelah website siap.</p>
        </>
      )}
    </div>
  );
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null); // label menu yang terbuka
  const [pinned, setPinned] = useState(false); // dibuka lewat klik/papan ketik
  const [active, setActive] = useState(0); // kartu aktif di kolom kiri
  const headerRef = useRef(null);

  const closeMenu = () => {
    setMenu(null);
    setPinned(false);
  };
  const hoverMenu = (label, on) => {
    if (pinned) return;
    setMenu(on ? label : null);
    if (on) setActive(0);
  };
  const clickMenu = (label) => {
    const closing = menu === label && pinned;
    setMenu(closing ? null : label);
    setPinned(!closing);
    setActive(0);
  };

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeMenu();
    const onDown = (e) => headerRef.current && !headerRef.current.contains(e.target) && closeMenu();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, []);

  const cta = (
    <Link href="/pesan" onClick={() => setOpen(false)} className="btn btn-primary min-h-11">
      Pesan Website <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );

  const current = navMenu.find((l) => l.label === menu);
  const card = current?.children[active] ?? current?.children[0];

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => !pinned && setMenu(null)}
      className="sticky top-0 z-50 border-b border-white/10 bg-ink/92 text-white backdrop-blur-xl"
    >
      <nav aria-label="Navigasi utama" className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, ke beranda`} className="shrink-0 whitespace-nowrap">
          <Logo light />
        </Link>
        <ul className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-white/65 lg:flex xl:gap-7">
          {navMenu.map((l) =>
            l.children ? (
              <li key={l.label} onMouseEnter={() => hoverMenu(l.label, true)}>
                <button
                  type="button"
                  aria-expanded={menu === l.label}
                  aria-controls="menu-besar"
                  onClick={() => clickMenu(l.label)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 transition-colors hover:text-white ${menu === l.label ? 'bg-white/10 text-white' : ''}`}
                >
                  {l.label}
                  <ChevronDown className={`size-4 transition-transform duration-200 ${menu === l.label ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </li>
            ) : (
              <li key={l.href} onMouseEnter={() => hoverMenu(null, false)}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <div className="hidden shrink-0 whitespace-nowrap lg:block">{cta}</div>
        <button
          type="button"
          className="-mr-2 flex size-11 cursor-pointer items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {/* Menu besar (desktop): kartu di kiri, tautan di tengah, pratinjau di kanan. */}
      <div
        id="menu-besar"
        className={`${current ? 'hidden lg:block' : 'hidden'} absolute inset-x-0 top-full border-b border-white/10 bg-[#0b1120] shadow-2xl shadow-black/50`}
      >
        {current && card && (
          <div key={current.label} className="menu-in container-page grid gap-8 py-9 xl:gap-10 lg:grid-cols-[14rem_minmax(0,1fr)_14rem] xl:grid-cols-[19rem_minmax(0,1fr)_22rem]">
            <div>
              <p className="text-xs font-semibold tracking-wider text-white/50 uppercase">{current.label}</p>
              <ul className="mt-4 space-y-2.5">
                {current.children.map((c, i) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      onClick={closeMenu}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors ${
                        i === active ? 'border-white/20 bg-white/10' : 'border-transparent bg-black/30 hover:bg-white/5'
                      }`}
                    >
                      <span>
                        <span className="block font-semibold text-white">{c.label}</span>
                        <span className="mt-1 block text-sm leading-snug text-white/60">{c.desc}</span>
                      </span>
                      {i === active && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div key={`${card.label}-links`} className="fade-in">
              <p className="text-xs font-semibold tracking-wider text-white/50 uppercase">{card.heading}</p>
              <ul className="mt-4 space-y-1">
                {card.links.map((l) => {
                  const Icon = icons[l.icon] ?? FileText;
                  return (
                    <li key={l.label}>
                      <Link href={l.href} onClick={closeMenu} className="flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/5">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-soft">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-semibold text-white">{l.label}</span>
                          <span className="mt-0.5 block text-sm leading-snug text-white/60">{l.desc}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div key={`${card.label}-preview`} className="fade-in">
              <Preview data={card.preview} />
            </div>
          </div>
        )}
      </div>

      <div
        id="menu-mobile"
        className={`${open ? 'block' : 'hidden'} max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden`}
      >
        <ul className="container-page pb-5">
          {navMenu.map((l) =>
            l.children ? (
              <li key={l.label} className="border-b border-white/10">
                <p className="pt-4 pb-1 text-xs font-semibold tracking-wide text-white/50 uppercase">{l.label}</p>
                <ul className="pb-2">
                  {l.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} onClick={() => setOpen(false)} className="block py-3 font-medium">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={l.href} className="border-b border-white/10">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 font-medium">
                  {l.label}
                </Link>
              </li>
            ),
          )}
          <li className="grid pt-5">{cta}</li>
        </ul>
      </div>
    </header>
  );
}
