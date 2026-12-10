'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Search } from 'lucide-react';
import DemoFrame from './DemoFrame';
import { featuredProjects, launch, packages, portfolioCategories, projects } from '@/lib/content';
import { site, waLink } from '@/lib/site';

const stepNames = ['Desain', 'Paket', 'Data usaha', 'Kirim'];
// Jika pencatat sudah dipasang, pesanan disimpan dan nomor pelanggan diperlukan.
const recording = Boolean(site.orderEndpoint);
const custom = { id: 'khusus', name: 'Desain khusus', type: 'Belum menemukan yang cocok? Kita rancang bersama setelah berdiskusi.' };

const fields = [
  { name: 'nama', label: 'Nama Anda', required: true, autoComplete: 'name', maxLength: 60 },
  { name: 'usaha', label: 'Nama usaha', required: true, autoComplete: 'organization', maxLength: 80 },
  ...(recording
    ? [{ name: 'wa', label: 'Nomor WhatsApp', type: 'tel', required: true, autoComplete: 'tel', placeholder: '0812 3456 7890', pattern: '[+]?[0-9 .\\-]{9,18}', title: 'Isi 9 sampai 15 angka', maxLength: 18 }]
    : []),
  { name: 'domain', label: 'Nama domain yang diinginkan' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 80 },
];

const input = 'mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-base focus:border-accent';

function priceText(pkg) {
  return pkg.prefix ? `${pkg.prefix} ${pkg.price}` : pkg.price;
}

const basePrice = (pkg) => Number(pkg.price.replace(/\D/g, ''));
const rupiah = (n) => `Rp ${n.toLocaleString('id-ID')}`;

// Sama dengan hitungan di Apps Script. Di sini hanya untuk tampilan; angka resmi dicatat server.
function discountOf(promo, base) {
  if (!promo) return 0;
  let cut = promo.jenis === 'persen' ? Math.floor((base * Math.min(promo.nilai, 100)) / 100) : promo.nilai;
  if (promo.maks > 0) cut = Math.min(cut, promo.maks);
  return Math.max(0, Math.min(cut, base));
}

function downPayment(pkg, cut = 0) {
  const half = (basePrice(pkg) - cut) / 2;
  return `${pkg.prefix ? 'Mulai ' : ''}${rupiah(half)}`;
}

// Pengecekan lewat DNS publik: nama yang tidak punya catatan DNS (NXDOMAIN) hampir pasti belum didaftarkan.
const tlds = ['.com', '.id', '.web.id', '.my.id'];
const validName = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/;

async function lookup(name) {
  try {
    const response = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(name)}&type=NS`, { signal: AbortSignal.timeout(8000) });
    const result = await response.json();
    if (result.Status === 3) return 'tersedia';
    if (result.Status === 0) return 'dipakai';
    return 'gagal';
  } catch {
    return 'gagal';
  }
}

const domainLabel = { tersedia: 'Kemungkinan tersedia', dipakai: 'Sudah dipakai', gagal: 'Tidak bisa dicek' };

function DomainField({ value, onChange }) {
  const [results, setResults] = useState(null); // null | 'checking' | 'invalid' | [{ name, state }]

  const check = async () => {
    const typed = value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[/?#].*$/, '');
    if (!typed || !validName.test(typed)) return setResults('invalid');
    setResults('checking');
    const names = typed.includes('.') ? [typed] : tlds.map((t) => typed + t);
    setResults(await Promise.all(names.map(async (name) => ({ name, state: await lookup(name) }))));
  };

  return (
    <div>
      <label htmlFor="domain" className="text-sm font-semibold">
        Nama domain yang diinginkan <span className="font-normal text-muted">(boleh dikosongkan)</span>
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="domain"
          className={`${input} mt-0 min-w-0 flex-1`}
          value={value}
          maxLength={63}
          placeholder="contoh: kopisenja atau kopisenja.com"
          onChange={(e) => {
            onChange(e.target.value);
            setResults(null);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              check();
            }
          }}
        />
        <button type="button" onClick={check} disabled={results === 'checking'} className="btn btn-outline shrink-0 disabled:cursor-wait disabled:opacity-60">
          <Search className="size-4" aria-hidden="true" /> Cek
        </button>
      </div>
      <p className="mt-1.5 text-sm text-muted">
        Tulis namanya saja untuk memeriksa .com, .id, .web.id, dan .my.id sekaligus. Hasil ini perkiraan awal; kepastian kami konfirmasi saat mendaftarkan.
      </p>
      <div role="status" aria-live="polite">
        {results === 'checking' && <p className="mt-3 text-sm text-muted">Memeriksa…</p>}
        {results === 'invalid' && <p className="mt-3 text-sm font-medium">Gunakan huruf, angka, dan tanda hubung saja, tanpa spasi.</p>}
        {Array.isArray(results) && (
          <ul className="mt-3 divide-y divide-line rounded-lg border border-line bg-white text-sm">
            {results.map(({ name, state }) => (
              <li key={name} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="font-medium break-all">{name}</span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className={state === 'tersedia' ? 'font-semibold text-accent' : 'text-muted'}>{domainLabel[state]}</span>
                  {state === 'tersedia' && value.trim().toLowerCase() !== name && (
                    <button type="button" onClick={() => onChange(name)} className="text-link cursor-pointer">
                      Pakai
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Choice({ name, value, checked, onChange, children }) {
  return (
    <label
      className={`relative block cursor-pointer overflow-hidden rounded-2xl border-2 bg-white transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent ${
        checked ? 'border-accent' : 'border-line hover:border-ink/30'
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
      {checked && (
        <span className="absolute top-3 right-3 z-10 flex size-7 items-center justify-center rounded-full bg-accent text-white">
          <Check className="size-4" aria-hidden="true" />
        </span>
      )}
      {children}
    </label>
  );
}

export default function OrderWizard() {
  const [step, setStep] = useState(0);
  const [design, setDesign] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [packageId, setPackageId] = useState('');
  const [data, setData] = useState({ nama: '', usaha: '', wa: '', domain: '', email: '', catatan: '' });
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | saved | failed
  const [promo, setPromo] = useState(null);
  const [codeInput, setCodeInput] = useState('');
  const [codeState, setCodeState] = useState('idle'); // idle | checking | ok | invalid | busy | error
  const [recorded, setRecorded] = useState(null);
  const headingRef = useRef(null);
  const moved = useRef(false);

  const chosenDesign = [...projects, custom].find((p) => p.id === design);
  const pkg = packages.find((p) => p.id === packageId);
  // "Semua" hanya menampilkan enam terbaik; desain yang sudah dipilih tetap terlihat.
  const shown = filter === 'Semua' ? featuredProjects : projects.filter((p) => p.categories.includes(filter));
  const designs = chosenDesign && chosenDesign !== custom && !shown.includes(chosenDesign) ? [chosenDesign, ...shown] : shown;
  const cut = pkg ? discountOf(promo, basePrice(pkg)) : 0;

  const applyCode = async () => {
    const kode = codeInput.toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!kode) return;
    setCodeState('checking');
    setPromo(null);
    try {
      const response = await fetch(`${site.orderEndpoint}?kode=${encodeURIComponent(kode)}`, { signal: AbortSignal.timeout(15000) });
      const result = await response.json();
      if (result.sah) {
        setPromo({ kode, jenis: result.jenis, nilai: result.nilai, maks: result.maks });
        setCodeState('ok');
      } else {
        setCodeState(result.galat ? 'busy' : 'invalid');
      }
    } catch {
      setCodeState('error');
    }
  };

  // Pilihan dari tombol di beranda atau halaman demo, mis. /pesan?desain=kopi-senja
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const fromDesign = projects.find((p) => p.id === query.get('desain'));
    const fromPackage = packages.find((p) => p.id === query.get('paket'));
    if (fromDesign) {
      setDesign(fromDesign.id);
      setPackageId(fromDesign.packageId);
      setStep(1);
    }
    if (fromPackage) setPackageId(fromPackage.id);
  }, []);

  useEffect(() => {
    if (!moved.current) return;
    headingRef.current.focus({ preventScroll: true });
    headingRef.current.scrollIntoView({ block: 'start' });
  }, [step]);

  const go = (next) => {
    moved.current = true;
    setSent(false);
    setStatus('idle');
    setStep(next);
  };

  const chooseDesign = (id) => {
    setDesign(id);
    const suggested = projects.find((p) => p.id === id)?.packageId;
    if (suggested && !packageId) setPackageId(suggested);
  };

  const save = async () => {
    setStatus('sending');
    try {
      // Tanpa header Content-Type khusus, agar Apps Script menerimanya tanpa preflight CORS.
      const response = await fetch(site.orderEndpoint, {
        method: 'POST',
        body: JSON.stringify({
          ...data,
          desain: chosenDesign?.name,
          paket: pkg?.name,
          harga: pkg && priceText(pkg),
          hargaDasar: pkg && basePrice(pkg),
          kode: promo?.kode,
          setuju: agreed,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      setRecorded(result);
      setStatus(result.ok ? 'saved' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (step < 3) go(step + 1);
    else if (status !== 'sending') save();
  };

  const summary = [
    ['Desain', chosenDesign?.name],
    ['Paket', pkg?.name],
    ['Nama', data.nama],
    ['Usaha', data.usaha],
    ['WhatsApp', data.wa],
    ['Domain', data.domain],
    ['Email', data.email],
    ['Catatan', data.catatan],
  ].filter(([, value]) => value?.trim());

  const message = [
    'Halo Pandoo Studio, saya ingin memesan website.',
    '',
    ...summary.map(([key, value]) => `${key}: ${value.trim()}`),
    pkg ? `Harga paket: ${priceText(pkg)}` : '',
    promo && cut ? `Kode diskon: ${promo.kode} (potongan ${rupiah(cut)})` : '',
    '',
    'Mohon dihubungi untuk membahas detailnya.',
  ].join('\n');

  const ready = [Boolean(design), Boolean(pkg), true, true][step];
  const saved = status === 'saved';
  const titles = ['Pilih desain yang paling mendekati', 'Pilih paket', 'Ceritakan usaha Anda', 'Periksa lalu kirim'];

  return (
    <div className="container-page py-10 sm:py-14">
      <ol className="grid grid-cols-4 gap-2" aria-label="Langkah pemesanan">
        {stepNames.map((name, i) => (
          <li key={name} aria-current={i === step ? 'step' : undefined}>
            <button
              type="button"
              disabled={i >= step || saved || status === 'sending'}
              onClick={() => go(i)}
              className={`w-full border-t-4 pt-3 text-left text-xs font-semibold transition-colors enabled:cursor-pointer sm:text-sm ${
                i <= step ? 'border-accent text-ink' : 'border-line text-muted'
              }`}
            >
              {i + 1}. {name}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
        <form onSubmit={submit} className="min-w-0">
          <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold tracking-[-0.02em] outline-none sm:text-3xl">
            {saved ? 'Pesanan Anda sudah tercatat' : titles[step]}
          </h2>

          {step === 0 && (
            <fieldset className="mt-6 grid gap-5 sm:grid-cols-2">
              <legend className="sr-only">Desain website</legend>
              <div role="group" aria-label="Filter kategori desain" className="flex flex-wrap gap-2 sm:col-span-2">
                {portfolioCategories.map((c) => (
                  <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={`min-h-10 cursor-pointer rounded-lg px-4 text-sm font-semibold ${filter === c ? 'bg-ink text-white' : 'bg-mist text-muted hover:text-ink'}`}>
                    {c}
                  </button>
                ))}
              </div>
              {designs.map((p) => (
                <div key={p.id}>
                  <Choice name="desain" value={p.id} checked={design === p.id} onChange={chooseDesign}>
                    <DemoFrame id={p.id} title={`Pratinjau desain ${p.name}`} />
                    <span className="block border-t border-line p-4">
                      <span className="block font-bold">{p.name}</span>
                      <span className="mt-1 block text-sm text-muted">{p.type}</span>
                    </span>
                  </Choice>
                  <a href={`/demo/${p.id}`} target="_blank" rel="noopener" className="text-link mt-3">
                    Lihat demo penuh<span className="sr-only"> {p.name}</span> <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              ))}
              <div className="sm:col-span-2">
                <Choice name="desain" value={custom.id} checked={design === custom.id} onChange={chooseDesign}>
                  <span className="block p-5 pr-14">
                    <span className="block font-bold">{custom.name}</span>
                    <span className="mt-1 block text-sm text-muted">{custom.type}</span>
                  </span>
                </Choice>
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="mt-6 space-y-4">
              <legend className="sr-only">Paket</legend>
              {launch.active && <p className="text-sm text-muted">{launch.note}</p>}
              {packages.map((p) => (
                <Choice key={p.id} name="paket" value={p.id} checked={packageId === p.id} onChange={setPackageId}>
                  <span className="block p-6 pr-14">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <span className="text-lg font-bold">{p.name}</span>
                      <span className="text-xl font-bold tabular-nums">{priceText(p)}</span>
                    </span>
                    <span className="mt-2 block text-sm text-muted">{p.tagline}</span>
                    <span className="mt-3 block text-sm">
                      {p.specs.pages} · {p.specs.duration} · perpanjangan {p.specs.renewal}
                    </span>
                  </span>
                </Choice>
              ))}
            </fieldset>
          )}

          {step === 2 && (
            <div className="mt-6 space-y-5">
              {fields.map(({ name, label, hint, ...props }) =>
                name === 'domain' ? (
                  <DomainField key={name} value={data.domain} onChange={(domain) => setData((d) => ({ ...d, domain }))} />
                ) : (
                <div key={name}>
                  <label htmlFor={name} className="text-sm font-semibold">
                    {label} {!props.required && <span className="font-normal text-muted">(boleh dikosongkan)</span>}
                  </label>
                  <input id={name} className={input} value={data[name]} onChange={(e) => setData({ ...data, [name]: e.target.value })} {...props} />
                  {hint && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
                </div>
                ),
              )}
              <div>
                <label htmlFor="catatan" className="text-sm font-semibold">
                  Website ini ingin dipakai untuk apa? <span className="font-normal text-muted">(boleh dikosongkan)</span>
                </label>
                <textarea id="catatan" rows={4} maxLength={600} className={input} value={data.catatan} onChange={(e) => setData({ ...data, catatan: e.target.value })} />
              </div>
            </div>
          )}

          {saved && (
            <div className="mt-6">
              <p className="max-w-xl leading-relaxed text-muted">
                Terima kasih, {data.nama.trim()}. Admin kami akan menghubungi Anda lewat WhatsApp di {data.wa} untuk memperjelas arah
                website. Belum ada pembayaran di tahap ini.
              </p>
              {recorded?.kode && (
                <p className="mt-4 max-w-xl font-medium">
                  Kode {recorded.kode} diterapkan. Potongan {rupiah(recorded.potongan)}, total {pkg?.prefix ? 'mulai ' : ''}{rupiah(recorded.total)}.
                </p>
              )}
              {promo && !recorded?.kode && (
                <p className="mt-4 max-w-xl font-medium">Kode {promo.kode} sudah tidak berlaku saat pesanan masuk. Admin akan memastikannya saat menghubungi Anda.</p>
              )}
              <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6">
                Chat admin sekarang <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          )}

          {step === 3 && !saved && (
            <div className="mt-6">
              <dl className="border-t border-line">
                {summary.map(([key, value]) => (
                  <div key={key} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-sm text-muted">{key}</dt>
                    <dd className="font-medium break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              {recording && (
                <div className="mt-6">
                  <label htmlFor="kode" className="text-sm font-semibold">
                    Punya kode diskon? <span className="font-normal text-muted">(boleh dikosongkan)</span>
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                      id="kode"
                      className={`${input} mt-0 min-w-0 flex-1 uppercase`}
                      value={codeInput}
                      maxLength={20}
                      autoComplete="off"
                      onChange={(e) => {
                        setCodeInput(e.target.value);
                        setPromo(null);
                        setCodeState('idle');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          applyCode();
                        }
                      }}
                    />
                    <button type="button" onClick={applyCode} disabled={codeState === 'checking'} className="btn btn-outline shrink-0 disabled:cursor-wait disabled:opacity-60">
                      Terapkan
                    </button>
                  </div>
                  <p role="status" className="mt-2 text-sm font-medium">
                    {codeState === 'checking' && 'Memeriksa kode…'}
                    {codeState === 'ok' && cut > 0 && `Kode berlaku. Potongan ${rupiah(cut)}.`}
                    {codeState === 'ok' && !cut && 'Kode berlaku. Pilih paket untuk melihat potongannya.'}
                    {codeState === 'invalid' && 'Kode tidak ditemukan atau sudah tidak berlaku.'}
                    {codeState === 'busy' && 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.'}
                    {codeState === 'error' && 'Kode belum bisa diperiksa. Coba lagi, atau sebutkan kode ke admin lewat WhatsApp.'}
                  </p>
                </div>
              )}
              {recording ? (
                <label className="mt-5 flex cursor-pointer items-start gap-3 leading-relaxed">
                  <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 size-5 shrink-0 accent-accent" />
                  <span>Saya setuju data di atas disimpan Pandoo Studio untuk menghubungi saya soal pesanan ini.</span>
                </label>
              ) : (
                <p className="mt-5 leading-relaxed text-muted">
                  Tombol di bawah membuka WhatsApp dengan pesanan yang sudah tersusun. Tekan kirim, lalu admin kami membalas untuk
                  memperjelas arah website Anda. Belum ada pembayaran di tahap ini.
                </p>
              )}
            </div>
          )}

          {status === 'failed' && (
            <div role="alert" className="mt-6 rounded-lg border border-ink/20 bg-mist p-5">
              <p className="leading-relaxed">Pesanan belum bisa dipastikan tersimpan. Kirim lewat WhatsApp agar tidak terlewat.</p>
              <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">
                Kirim via WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          )}

          {!saved && (
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} disabled={status === 'sending'} className="btn btn-outline">
                <ArrowLeft className="size-4" aria-hidden="true" /> Sebelumnya
              </button>
            ) : (
              <span />
            )}
            {step < 3 ? (
              <button key="next" type="submit" disabled={!ready} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40">
                Lanjut <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            ) : recording ? (
              <button key="save" type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:cursor-wait disabled:opacity-60">
                {status === 'sending' ? 'Mengirim…' : 'Kirim Pesanan'} <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            ) : (
              <a key="send" href={waLink(message)} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)} className="btn btn-primary">
                Kirim Pesanan via WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
          )}
          <p role="status" className="mt-4 text-sm font-medium">
            {sent && 'WhatsApp sudah dibuka. Pesanan baru masuk setelah Anda menekan tombol kirim di sana.'}
          </p>
        </form>

        <aside className="night rounded-2xl p-6 lg:sticky lg:top-24">
          <h2 className="font-bold">Ringkasan pesanan</h2>
          <dl className="mt-4 text-sm">
            {[
              ['Desain', chosenDesign?.name ?? 'Belum dipilih'],
              ['Paket', pkg?.name ?? 'Belum dipilih'],
              ['Domain & hosting', 'Tahun pertama termasuk'],
            ].map(([key, value]) => (
              <div key={key} className="border-t border-white/15 py-3">
                <dt className="text-white/55">{key}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          {pkg && (
            <div className="border-t border-white/15 pt-4">
              <p className="text-sm text-white/55">Total</p>
              {cut > 0 && (
                <>
                  <p className="text-sm text-white/55 tabular-nums">
                    <s>{priceText(pkg)}</s>
                  </p>
                  <p className="text-sm font-semibold tabular-nums">Kode {promo.kode}: −{rupiah(cut)}</p>
                </>
              )}
              <p className="text-2xl font-bold tracking-[-0.02em] tabular-nums">
                {cut > 0 ? `${pkg.prefix ? `${pkg.prefix} ` : ''}${rupiah(basePrice(pkg) - cut)}` : priceText(pkg)}
              </p>
              <p className="mt-2 text-sm text-white/65">DP 50% setelah disepakati: {downPayment(pkg, cut)}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
