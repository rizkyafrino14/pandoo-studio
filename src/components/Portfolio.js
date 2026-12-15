'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import DemoFrame from './DemoFrame';
import { portfolioCategories, projects } from '@/lib/content';

// `all`: dipakai halaman /portofolio (ada tab "Semua"). Di beranda tab itu diganti tautan ke /portofolio
// dan tiap kategori dibatasi enam desain.
export default function Portfolio({ all = false }) {
  const [filter, setFilter] = useState(all ? 'Semua' : 'UMKM');
  const [active, setActive] = useState(null);
  const dialogRef = useRef(null);
  const matched = filter === 'Semua' ? projects : projects.filter((p) => p.categories.includes(filter));
  const visible = all ? matched : matched.slice(0, 6);

  // <dialog> bawaan browser sudah menangani fokus dan tombol Esc.
  const open = (project) => {
    setActive(project);
    dialogRef.current.showModal();
    dialogRef.current.scrollTop = 0;
  };
  const close = () => dialogRef.current.close();

  return (
    <>
      <div role="group" aria-label="Filter kategori portofolio" className="mx-auto mt-10 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-xl bg-white p-1.5 shadow-sm">
        {portfolioCategories.filter((c) => all || c !== 'Semua').map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`min-h-10 cursor-pointer rounded-lg px-4 text-sm font-semibold transition-colors ${
              filter === c ? 'bg-ink text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {c}
          </button>
        ))}
        {!all && (
          <Link href="/portofolio" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold text-accent">
            Lihat semua desain <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <li key={p.id} className="rise">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(7_11_22/0.35)]">
              <a href={`/demo/${p.id}`} target="_blank" rel="noopener" aria-label={`Buka demo ${p.name}`} className="block border-b border-line">
                <DemoFrame id={p.id} title={`Pratinjau desain ${p.name}`} />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm text-muted">{p.categories.join(' / ')}</p>
                <h3 className="mt-1 text-xl font-bold tracking-[-0.02em]">{p.name}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{p.type}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/pesan?desain=${p.id}`} className="btn btn-primary min-h-11 flex-1">
                    Pilih Desain Ini <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a href={`/demo/${p.id}`} target="_blank" rel="noopener" className="btn btn-outline min-h-11">
                    Lihat Demo<span className="sr-only"> {p.name}</span>
                  </a>
                </div>
                <button type="button" onClick={() => open(p)} aria-haspopup="dialog" className="text-link mt-4 cursor-pointer self-start">
                  Baca studi kasus<span className="sr-only"> {p.name}</span>
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="modal-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto max-h-[90dvh] w-[min(44rem,calc(100%-2rem))] overflow-y-auto rounded-lg p-0 text-ink"
      >
        {active && (
          <div className="p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Studi kasus konsep</p>
                <h3 id="modal-title" className="mt-1 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{active.name}</h3>
                <p className="mt-2 text-sm text-muted">{active.type}</p>
              </div>
              <button type="button" onClick={close} aria-label="Tutup detail proyek" className="-mt-2 -mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <dl className="mt-8 border-t border-line">
              {[['Tantangan', active.challenge], ['Solusi Pandoo', active.solution]].map(([k, v]) => (
                <div key={k} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="leading-relaxed text-muted">{v}</dd>
                </div>
              ))}
              <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold">Hasil & target</dt>
                <dd className="space-y-2 text-muted">
                  {active.results.map((r) => (
                    <p key={r}>{r}</p>
                  ))}
                </dd>
              </div>
            </dl>
            <Link href={`/pesan?desain=${active.id}`} className="btn btn-primary mt-8 w-full">
              Pesan Web Seperti Ini <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </dialog>
    </>
  );
}
