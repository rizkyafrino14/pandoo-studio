'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { navLinks, site } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const cta = (
    <Link href="/pesan" onClick={() => setOpen(false)} className="btn btn-primary min-h-11">
      Pesan Website <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/92 text-white backdrop-blur-xl">
      <nav aria-label="Navigasi utama" className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, ke beranda`}>
          <Logo light />
        </Link>
        <ul className="hidden items-center gap-7 text-sm font-medium text-white/65 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">{cta}</div>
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
      <div
        id="menu-mobile"
        className={`${open ? 'block' : 'hidden'} max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden`}
      >
        <ul className="container-page pb-5">
          {navLinks.map((l) => (
            <li key={l.href} className="border-b border-white/10">
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 font-medium">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="grid pt-5">{cta}</li>
        </ul>
      </div>
    </header>
  );
}
