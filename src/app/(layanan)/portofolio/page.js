import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import Portfolio from '@/components/Portfolio';
import { projects } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { site, waLink } from '@/lib/site';

const path = '/portofolio';

export const metadata = pageMetadata({
  path,
  title: `Portofolio: ${projects.length} Contoh Desain Website | Pandoo Studio`,
  description: `Lihat ${projects.length} contoh desain website untuk klinik, kedai kopi, katering, barbershop, toko online, dan usaha lain. Coba langsung, lalu pilih yang cocok.`,
});

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Beranda', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Portofolio', item: `${site.url}${path}` },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <header className="night py-16 sm:py-24">
        <div className="backdrop-grid" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link href="/" className="underline">Beranda</Link> / <span aria-current="page">Portofolio</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-6xl">
            {projects.length} desain website untuk dicoba langsung
          </h1>
          <p className="lead max-w-2xl">
            Setiap contoh adalah halaman web sungguhan yang bisa dibuka dan digulir. Nama bisnis dan datanya fiktif, dibuat untuk menunjukkan desain.
          </p>
        </div>
      </header>

      <div className="section bg-mist">
        <div className="container-page">
          <h2 className="sr-only">Semua desain</h2>
          <Portfolio all />
        </div>
      </div>

      <section className="section">
        <div className="container-page text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-balance sm:text-4xl">Belum ada yang pas dengan usaha Anda?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            Ceritakan usaha Anda. Desain bisa disesuaikan, mulai dari warna dan susunan sampai isi halaman.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/pesan" className="btn btn-primary">
              Pesan Website <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={waLink('Halo Pandoo Studio, saya sudah melihat portofolio dan ingin konsultasi.')} target="_blank" rel="noopener" className="btn btn-outline">
              Konsultasi lewat WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
