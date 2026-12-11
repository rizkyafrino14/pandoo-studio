// Isi artikel sederhana: judul bagian, paragraf, daftar poin, dan contoh.
export default function ArticleSections({ sections }) {
  return (
    <div className="max-w-2xl space-y-14">
      {sections.map((s) => (
        <section key={s.h}>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">{s.h}</h2>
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
        </section>
      ))}
    </div>
  );
}
