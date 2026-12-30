'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import DemoFrame from './DemoFrame';
import { featuredProjects as projects } from '@/lib/content';

// Satu desain ditampilkan di dua layar: laptop (diam, menggulir saat disorot) dan ponsel (menggulir pelan).
export default function HeroPreview() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const previous = () => setActive((current) => (current - 1 + projects.length) % projects.length);
  const next = () => setActive((current) => (current + 1) % projects.length);

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label="Contoh website Pandoo">
      <div className="group mr-[7%] overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-ink">
          <p className="truncate text-sm font-semibold">{project.name}</p>
          <a href={`/demo/${project.id}`} target="_blank" rel="noopener" className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            Buka demo <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <a href={`/demo/${project.id}`} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" className="rise block">
          <DemoFrame key={project.id} id={project.id} title={`Tampilan laptop ${project.name}`} eager />
        </a>
      </div>

      <div className="demo-pause absolute right-0 bottom-0 w-[27%] rounded-[1.4rem] border border-white/25 bg-ink p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
        <DemoFrame
          key={project.id}
          id={project.id}
          title={`Tampilan ponsel ${project.name}`}
          width={390}
          className="aspect-9/18 rounded-2xl"
          auto
        />
      </div>

      <div className="mt-4 mr-[31%] flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] p-2.5 shadow-lg shadow-black/10">
        <button
          type="button"
          onClick={previous}
          aria-label="Lihat contoh website sebelumnya"
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1 px-1">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold text-white">{project.tab}</p>
            <p className="shrink-0 text-[0.65rem] font-semibold tracking-[0.08em] text-white/50 tabular-nums">
              {String(active + 1).padStart(2, '0')} <span className="text-white/25">/</span> {String(projects.length).padStart(2, '0')}
            </p>
          </div>
          <div
            role="progressbar"
            aria-label="Urutan contoh website"
            aria-valuemin={1}
            aria-valuemax={projects.length}
            aria-valuenow={active + 1}
            className="h-1 overflow-hidden rounded-full bg-white/10"
          >
            <span
              className="block h-full rounded-full bg-gradient-to-r from-live to-accent-soft transition-[width] duration-300"
              style={{ width: `${((active + 1) / projects.length) * 100}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Lihat contoh website berikutnya"
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent text-white transition-colors hover:bg-[#536cff] focus-visible:outline-white"
        >
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {project.tab}, contoh {active + 1} dari {projects.length}
        </span>
      </div>
    </div>
  );
}
