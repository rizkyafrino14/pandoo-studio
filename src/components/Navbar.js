'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { navMenu, site } from '@/lib/site';

const linkClass = 'transition-colors hover:text-white';

function DropdownItem({ item, active, onToggle, onClose }) {
  const id = `submenu-${item.label.toLowerCase().replace(/\W+/g, '-')}`;
  return (
    <li
      className="relative"
      onMouseEnter={() => onToggle(item.label, true)}
      onMouseLeave={() => onToggle(item.label, false)}
    >
      <button
        type="button"
        aria-expanded={active}
        aria-controls={id}
        onClick={() => onToggle(item.label)}
        className={`flex cursor-pointer items-center gap-1.5 ${linkClass} ${active ? 'text-white' : ''}`}
      >
        {item.label}
        <ChevronDown className={`size-4 transition-transform duration-200 ${active ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {/* pt-3 menjaga area hover tetap menyambung antara tombol dan panel. */}
      <div id={id} className={`${active ? 'block' : 'hidden'} absolute top-full left-0 z-10 w-80 pt-3`}>
        <ul className="rounded-xl border border-white/10 bg-ink p-2 shadow-2xl shadow-black/40">
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={onClose} className="block rounded-lg p-3 transition-colors hover:bg-white/5 focus-visible:bg-white/5">
                <span className="block font-semibold text-white">{c.label}</span>
                <span className="mt-0.5 block text-xs leading-relaxed font-normal text-white/60">{c.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const navRef = useRef(null);

  // `pinned`: dibuka lewat klik atau papan ketik, jadi tidak ikut tertutup saat kursor pergi.
  const [pinned, setPinned] = useState(false);
  const toggle = (label, hover) => {
    if (hover === undefined) {
      const closing = menu === label && pinned;
      setMenu(closing ? null : label);
      setPinned(!closing);
    } else if (!pinned) {
      setMenu(hover ? label : null);
    }
  };

  useEffect(() => {
    const close = () => {
      setMenu(null);
      setPinned(false);
    };
    const onKey = (e) => e.key === 'Escape' && close();
    const onDown = (e) => navRef.current && !navRef.current.contains(e.target) && close();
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

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/92 text-white backdrop-blur-xl">
      <nav ref={navRef} aria-label="Navigasi utama" className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, ke beranda`} className="shrink-0 whitespace-nowrap">
          <Logo light />
        </Link>
        <ul className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-white/65 lg:flex xl:gap-7">
          {navMenu.map((l) =>
            l.children ? (
              <DropdownItem
                key={l.label}
                item={l}
                active={menu === l.label}
                onToggle={toggle}
                onClose={() => {
                  setMenu(null);
                  setPinned(false);
                }}
              />
            ) : (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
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
