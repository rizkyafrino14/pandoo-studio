import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, FileText, Landmark, Plus, QrCode, Wallet } from 'lucide-react';
import HeroPreview from '@/components/HeroPreview';
import NataruPromo from '@/components/NataruPromo';
import Portfolio from '@/components/Portfolio';
import Pricing from '@/components/Pricing';
import Testimoni from '@/components/Testimoni';
import LeadForm from '@/components/LeadForm';
import { faqs, packages, services, steps, values } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { articleLinks, defaultWaMessage, site, waLink } from '@/lib/site';

const artikelTerbaru = [...articleLinks].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
const tanggal = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const metadata = pageMetadata({
  title: 'Jasa Pembuatan Website Profesional | Pandoo Studio',
  description:
    `Pandoo Studio merancang dan membangun website cepat dan ramah SEO untuk UMKM serta bisnis lokal Indonesia. Mulai ${packages[0].price}, konsultasi gratis.`,
});

const payments = [
  { icon: Landmark, title: 'Transfer Bank', items: ['BCA', 'Mandiri', 'BRI', 'BNI', 'SeaBank'] },
  { icon: QrCode, title: 'QRIS', items: ['All Payment'] },
  { icon: Wallet, title: 'E-Wallet', items: ['GoPay', 'OVO', 'DANA', 'ShopeePay'] },
];

const terms = [
  ['Tahap 1', 'DP 50%', 'Dibayar sebelum desain dimulai, untuk pembelian domain dan memulai pengerjaan.'],
  ['Tahap 2', 'Pelunasan 50%', 'Dibayar setelah website selesai dicek dan siap online.'],
];

const delay = (ms) => ({ '--delay': `${ms}ms` });

function Heading({ title, children }) {
  return (
    <div data-reveal className="mx-auto max-w-3xl text-center">
      <h2 className="h2">{title}</h2>
      {children && <p className="lead mx-auto max-w-xl">{children}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="night">
        <div className="backdrop-grid" />
        <div className="container-page grid items-center gap-14 py-14 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h1 className="slide text-[2.4rem] leading-[1.08] font-bold tracking-[-0.045em] text-balance sm:text-5xl xl:text-[3.4rem]">
              Jasa pembuatan website profesional untuk bisnis yang ingin dipercaya
            </h1>
            <p className="slide lead max-w-xl" style={delay(120)}>{site.description}</p>
            <NataruPromo />
            <div className="rise mt-5 flex flex-col gap-3 sm:flex-row" style={delay(240)}>
              <Link href="/pesan" className="btn btn-primary">
                Pilih Desain & Pesan <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Konsultasi via WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/65" style={delay(340)}>
              {['Gratis Konsultasi', 'Revisi Fleksibel', 'Pembayaran Bertahap DP 50%'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-accent-soft" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rise" style={delay(200)}>
            <HeroPreview />
          </div>
        </div>
      </section>

      <section id="tentang" className="section">
        <div className="container-page">
          <div data-reveal className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <h2 className="h2">Kenalan dengan Pandoo: partner digital yang memandu bisnis Anda tumbuh online</h2>
            <p className="text-lg leading-relaxed text-muted">
              Nama kami adalah cara kerja kami: Panduan Desain & Optimasi Online. Bukan sekadar vendor koding, kami menjadi
              pemandu digital bagi UMKM, startup, dan bisnis lokal, dari menentukan isi halaman sampai membaca hasilnya di Google.
            </p>
          </div>
          <ul className="mt-16 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} data-reveal style={delay(i * 120)}>
                <article className="group relative h-full overflow-hidden rounded-2xl bg-mist p-8 transition-colors duration-500 hover:bg-ink hover:text-white">
                  <span className="block h-1 w-10 rounded-full bg-accent transition-[width] duration-500 group-hover:w-full" />
                  <h3 className="mt-10 text-xl font-bold tracking-[-0.02em]">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{v.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="layanan" className="night section">
        <div className="container-page">
          <Heading title="Empat pekerjaan, satu tim yang bertanggung jawab">
            Desain, kode, pencarian, dan perawatan dikerjakan sebagai satu kesatuan.
          </Heading>
          <ul className="mt-16 grid gap-x-12 md:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} data-reveal style={delay((i % 2) * 140)} className="border-t border-white/15 py-8">
                <h3 className="text-2xl font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/65">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <Check className="size-4 text-accent-soft" aria-hidden="true" /> {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="portofolio" className="section bg-mist">
        <div className="container-page">
          <Heading title="Lihat desainnya langsung, lalu pilih yang cocok">
            Setiap contoh adalah halaman web sungguhan. Nama bisnis dan datanya fiktif.
          </Heading>
          <Portfolio />
          <p className="mt-10 text-center">
            <a href="/portofolio" className="btn btn-outline">Lihat semua desain</a>
          </p>
        </div>
      </section>

      <Testimoni />

      <section id="harga" className="section">
        <div className="container-page">
          <Heading title="Biaya dan fasilitas tertulis jelas sejak awal">
            Termasuk biaya tahun kedua, supaya tidak ada kejutan.
          </Heading>
          <Pricing />
        </div>
      </section>

      <section id="pembayaran" className="section bg-mist">
        <div className="container-page">
          <Heading title="Dua tahap pembayaran, dengan invoice resmi" />
          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            <div data-reveal className="night rounded-2xl p-8 sm:p-10">
              <h3 className="text-xl font-bold">Skema Termin 2 Tahap</h3>
              <div aria-hidden="true" className="mt-8 grid grid-cols-2 gap-1.5">
                <span className="h-2 rounded-full bg-accent" />
                <span className="h-2 rounded-full bg-accent-soft" />
              </div>
              <ol className="mt-5 grid grid-cols-2 gap-6">
                {terms.map(([stage, amount, text]) => (
                  <li key={stage}>
                    <p className="text-sm text-white/55">{stage}</p>
                    <h4 className="mt-1 text-xl font-bold tracking-[-0.03em] sm:text-3xl">{amount}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal style={delay(140)} className="rounded-2xl bg-white p-8 sm:p-10">
              <h3 className="text-xl font-bold">Metode Pembayaran Diterima</h3>
              {payments.map(({ icon: Icon, title, items }) => (
                <div key={title} className="mt-6 border-t border-line pt-5">
                  <h4 className="flex items-center gap-2.5 text-sm font-semibold">
                    <Icon className="size-4 text-accent" aria-hidden="true" /> {title}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-md bg-mist px-3 py-1.5 text-sm font-medium">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="mt-6 flex items-center gap-2.5 text-sm text-muted">
                <FileText className="size-4 shrink-0 text-accent" aria-hidden="true" /> Invoice resmi dikirim untuk setiap pembayaran.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="alur" className="night section">
        <div className="container-page">
          <Heading title="Rute yang jelas dari obrolan pertama sampai online" />
          <div className="relative mt-20">
            <div aria-hidden="true" className="absolute top-0 bottom-0 left-[19px] w-px bg-white/15 lg:top-[19px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
              <div className="route-fill size-full bg-accent-soft" />
            </div>
            <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal style={delay(i * 150)} className="flex gap-6 lg:block">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent-soft bg-ink text-sm font-bold">
                    {i + 1}
                  </span>
                  <div className="lg:mt-8">
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="artikel" className="section bg-mist">
        <div className="container-page">
          <Heading title="Panduan untuk pemilik usaha">
            Tulisan singkat soal jualan, keuangan, dan website. Gratis dibaca.
          </Heading>
          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {artikelTerbaru.map((a, i) => (
              <li key={a.href} data-reveal style={delay(i * 120)}>
                <Link href={a.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(7_11_22/0.35)]">
                  {a.image && (
                    <span className="block overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.image.src} alt={a.image.alt} width="1600" height="900" loading="lazy" className="aspect-video w-full object-cover" />
                    </span>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <time dateTime={a.date} className="text-sm text-muted">{tanggal(a.date)}</time>
                    <h3 className="mt-2 flex-1 text-lg leading-snug font-bold tracking-[-0.02em] text-balance transition-colors group-hover:text-accent">
                      {a.title || a.label}
                    </h3>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                      Baca artikel <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center">
            <Link href="/artikel" className="btn btn-outline">Lihat semua artikel</Link>
          </p>
        </div>
      </section>

      <section id="faq" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <h2 data-reveal className="h2">Pertanyaan yang sering diajukan</h2>
          <div data-reveal className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} name="faq" className="group rounded-xl border border-line px-6 transition-colors open:border-transparent open:bg-mist">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-semibold [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <Plus className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="konsultasi" className="night section border-b border-white/10">
        <div className="backdrop-grid" />
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="h2">Mulai dari percakapan singkat</h2>
            <p className="lead max-w-md">
              Isi tiga kolom ini. WhatsApp akan terbuka dengan pesan yang sudah tersusun, Anda tinggal mengirimnya.
            </p>
          </div>
          <div data-reveal style={delay(140)} className="rounded-2xl border border-white/10 bg-panel/80 p-6 sm:p-9">
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
