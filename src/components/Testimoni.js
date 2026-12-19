'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Star, X } from 'lucide-react';
import { testimoni } from '@/lib/testimoni';

// Di layar lebar satu "halaman" berisi tiga kartu: kecil di atas, besar di tengah, kecil di bawah.
// Di HP kartu berjajar satu per satu.
const posisi = ['lg:col-start-1 lg:self-start', 'lg:col-start-2', 'lg:col-start-3 lg:self-end'];
const KECEPATAN = 40; // piksel per detik

function Bintang({ nilai }) {
  return (
    <div role="img" aria-label={`Rating ${nilai} dari 5`} className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          style={{ animationDelay: `${120 + n * 90}ms` }}
          className={`bintang size-6 ${n <= nilai ? 'fill-amber-400 text-amber-400' : 'fill-line text-line'}`}
        />
      ))}
      <span aria-hidden="true" className="ml-2 text-sm font-semibold">{nilai}/5</span>
    </div>
  );
}

function Kartu({ t, ke, salinan, buka }) {
  const besar = ke === 1;
  return (
    <figure
      aria-hidden={salinan || undefined}
      style={{ '--delay': `${ke * 180}ms` }}
      className={`group relative aspect-[4/5] w-[80%] shrink-0 overflow-hidden rounded-[1.25rem] bg-panel transition-[opacity,translate,scale] delay-[var(--delay)] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-data-[anim=sembunyi]/sec:translate-y-20 group-data-[anim=sembunyi]/sec:scale-90 group-data-[anim=sembunyi]/sec:opacity-0 group-data-[anim=sembunyi]/sec:delay-0 group-data-[anim=sembunyi]/sec:duration-0 sm:w-[46%] lg:row-start-1 lg:aspect-square lg:w-auto ${posisi[ke]}`}
    >
      {t.foto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={t.foto}
          alt={`${t.nama}, ${t.usaha}`}
          className={`absolute inset-0 size-full object-cover object-top transition duration-[900ms] ease-out group-hover:scale-[1.08] ${ke === 2 ? 'lg:grayscale lg:group-hover:grayscale-0' : ''}`}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.35),transparent_28%,transparent_45%,rgb(0_0_0/0.85))]" />
      <figcaption className={`relative flex h-full flex-col justify-between text-white ${besar ? 'p-5 lg:p-6' : 'p-5'}`}>
        <span className="font-semibold">{t.usaha}</span>
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <blockquote className={`leading-snug text-pretty ${besar ? 'text-[0.95rem] lg:text-lg' : 'text-[0.95rem]'}`}>{t.kata}</blockquote>
          <p className="mt-2 text-xs text-white/65">{t.nama}</p>
        </div>
      </figcaption>
      <button
        type="button"
        onClick={() => buka(t)}
        tabIndex={salinan ? -1 : 0}
        aria-haspopup="dialog"
        aria-label={`Lihat rating dan ulasan ${t.nama}`}
        className="absolute inset-0 cursor-pointer rounded-[1.25rem] focus-visible:outline-offset-[-3px]"
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-white/0 transition duration-500 ring-inset group-hover:ring-white/25" />
    </figure>
  );
}

export default function Testimoni() {
  const bagian = useRef(null);
  const rel = useRef(null);
  const jeda = useRef(0);
  const dialog = useRef(null);
  const [aktif, setAktif] = useState(null);
  const buka = (t) => {
    setAktif(t);
    dialog.current.showModal();
  };
  // Daftar digandakan supaya gulirnya bisa berputar tanpa putus.
  const berputar = testimoni.length > 3;

  useEffect(() => {
    const el = rel.current;
    const sec = bagian.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let terlihat = false;
    const pengamat = new IntersectionObserver(([e]) => {
      terlihat = e.isIntersecting;
      // Kartu disembunyikan lagi setelah bagian ini keluar layar, jadi animasinya berulang.
      if (!e.isIntersecting) sec.dataset.anim = 'sembunyi';
      else if (e.intersectionRatio >= 0.25) sec.dataset.anim = 'tampil';
    }, { threshold: [0, 0.25] });
    pengamat.observe(sec);

    let id;
    let lalu = performance.now();
    let x = 0;
    const jalan = (kini) => {
      const dt = Math.min(kini - lalu, 100);
      lalu = kini;
      if (berputar && terlihat && !dialog.current?.open && Date.now() > jeda.current) {
        if (Math.abs(x - el.scrollLeft) > 2) x = el.scrollLeft;
        x += (KECEPATAN * dt) / 1000;
        const kartu = el.querySelectorAll('figure');
        const putaran = kartu[testimoni.length].offsetLeft - kartu[0].offsetLeft;
        if (x >= putaran) x -= putaran;
        el.scrollLeft = x;
      }
      id = requestAnimationFrame(jalan);
    };
    id = requestAnimationFrame(jalan);

    const tahan = () => { jeda.current = Date.now() + 2500; };
    el.addEventListener('pointerdown', tahan);
    el.addEventListener('touchmove', tahan, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      pengamat.disconnect();
      el.removeEventListener('pointerdown', tahan);
      el.removeEventListener('touchmove', tahan);
    };
  }, [berputar]);

  if (!testimoni.length) return null;

  const halaman = [];
  for (let i = 0; i < testimoni.length; i += 3) halaman.push(testimoni.slice(i, i + 3));
  const geser = (arah) => {
    const el = rel.current;
    jeda.current = Date.now() + 2500;
    const langkah = el.clientWidth * (window.matchMedia('(min-width: 64rem)').matches ? 1 / 2 : 0.8);
    if (berputar && arah < 0 && el.scrollLeft < langkah) {
      const kartu = el.querySelectorAll('figure');
      el.scrollLeft += kartu[testimoni.length].offsetLeft - kartu[0].offsetLeft;
    }
    el.scrollBy({ left: arah * langkah, behavior: 'smooth' });
  };
  const tombol = 'flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white';

  return (
    <section id="testimoni" ref={bagian} className="night group/sec">
      <div className="mx-auto max-w-[64.5rem] border-white/10 px-5 py-20 sm:px-8 lg:border-x lg:py-24">
        <h2 data-reveal className="mx-auto max-w-xl text-center text-3xl leading-tight font-normal tracking-[-0.02em] text-balance sm:text-[2.6rem]">
          Pelanggan yang kini online bersama Pandoo
        </h2>
        <div ref={rel} className="relative mt-10 flex gap-4 overflow-x-auto [scrollbar-width:none] lg:gap-5 [&::-webkit-scrollbar]:hidden">
          {(berputar ? [false, true] : [false]).map((salinan) =>
            halaman.map((isi, h) => (
              <div key={`${salinan}-${h}`} className="contents lg:grid lg:w-full lg:shrink-0 lg:grid-cols-[3fr_5fr_3fr] lg:gap-x-5">
                {isi.map((t, ke) => <Kartu key={ke} t={t} ke={ke} salinan={salinan} buka={buka} />)}
              </div>
            )),
          )}
        </div>
        {testimoni.length > 1 && (
          <div className={`mt-8 flex justify-center gap-3 ${berputar ? '' : 'lg:hidden'}`}>
            <button type="button" className={tombol} onClick={() => geser(-1)} aria-label="Testimoni sebelumnya">
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" className={tombol} onClick={() => geser(1)} aria-label="Testimoni berikutnya">
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="ulasan-judul"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90dvh] w-[min(30rem,calc(100%-2rem))] overflow-y-auto rounded-2xl bg-white p-0 text-ink"
      >
        {aktif && (
          <div>
            <div className="relative">
              {aktif.foto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={aktif.foto} alt="" className="h-56 w-full object-cover object-top" />
              ) : (
                <div className="h-20 bg-ink" />
              )}
              <button type="button" onClick={() => dialog.current.close()} aria-label="Tutup ulasan" className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/75">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              {aktif.rating > 0 && <Bintang nilai={aktif.rating} />}
              <h3 id="ulasan-judul" className="mt-4 text-2xl font-bold tracking-[-0.02em]">{aktif.usaha}</h3>
              <p className="mt-1 text-sm text-muted">{[aktif.nama, aktif.tanggal].filter(Boolean).join(' · ')}</p>
              <blockquote className="mt-5 border-t border-line pt-5 leading-relaxed whitespace-pre-line text-muted">{aktif.feedback || aktif.kata}</blockquote>
              {aktif.web && (
                <a href={aktif.web} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">
                  Lihat websitenya <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
