import Link from 'next/link';

// Isi artikel sederhana: judul bagian, paragraf, daftar poin, contoh, tanya jawab, dan "Baca juga".
export default function ArticleSections({ sections }) {
  return (
    <div className="max-w-2xl space-y-14">
      {sections.map((s) => (
        <section key={s.h}>
          {s.h && <h2 className="text-2xl font-semibold tracking-[-0.02em]">{s.h}</h2>}
          {s.p?.map((t) => (
            <p key={t} className="mt-4 leading-relaxed text-muted">{t}</p>
          ))}
          {s.list && (
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-muted">
              {s.list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          {s.example && <p className="mt-4 border-l-4 border-accent pl-4 leading-relaxed">{s.example}</p>}
          {s.qa?.map(([q, a]) => (
            <div key={q} className="mt-6">
              <h3 className="font-semibold">{q}</h3>
              <p className="mt-2 leading-relaxed text-muted">{a}</p>
            </div>
          ))}
          {s.iklan && (
            <aside aria-label="Iklan Pandoo Studio" className="mt-8 rounded-2xl border border-accent p-6">
              <p className="text-xs font-semibold tracking-widest text-muted uppercase">Iklan · Pandoo Studio</p>
              <p className="mt-3 text-lg font-semibold">{s.iklan[0]}</p>
              <p className="mt-2 leading-relaxed text-muted">{s.iklan[1]}</p>
              <Link href="/pesan" className="btn btn-primary mt-5">Pilih Desain & Pesan</Link>
            </aside>
          )}
          {s.sumber && (
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm">
              {s.sumber.map(([href, nama]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">{nama}</a>
                </li>
              ))}
            </ul>
          )}
          {s.baca && (
            <p className="mt-6 text-sm font-semibold">
              Baca juga: <Link href={s.baca[0]} className="text-link">{s.baca[1]}</Link>
            </p>
          )}
        </section>
      ))}
    </div>
  );
}
