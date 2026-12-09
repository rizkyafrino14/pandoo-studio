'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Satu pengamat untuk semua elemen [data-reveal] di halaman.
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Hanya sembunyikan yang masih di bawah layar, agar tidak ada kedipan.
    const items = [...document.querySelectorAll('[data-reveal]')].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.state = 'shown';
          observer.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach((el) => {
      el.dataset.state = 'hidden';
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      items.forEach((el) => delete el.dataset.state);
    };
  }, [pathname]);

  return null;
}
