'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import DemoFrame from './DemoFrame';
import { featuredProjects as projects } from '@/lib/content';

// Satu desain ditampilkan di dua layar: laptop (diam, menggulir saat disorot) dan ponsel (menggulir pelan).
export default function HeroPreview() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <div className="relative">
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

      <div role="group" aria-label="Pilih contoh desain" className="mt-5 flex min-h-24 flex-wrap content-start gap-2 pr-[31%]">
        {projects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`min-h-10 cursor-pointer rounded-lg px-3.5 text-sm font-semibold transition-colors ${
              active === i ? 'bg-white text-ink' : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            {p.tab}
          </button>
        ))}
      </div>
    </div>
  );
}
