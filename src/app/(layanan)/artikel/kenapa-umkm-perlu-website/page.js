import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { packages } from '@/lib/content';
import { defaultWaMessage, site, waLink } from '@/lib/site';

const path = '/artikel/kenapa-umkm-perlu-website';
const title = 'Kenapa UMKM Perlu Website, Bukan Hanya Instagram';
const description =
  'Instagram bagus untuk promosi, tetapi bukan milik Anda. Ini alasan UMKM tetap perlu website sendiri, kapan website belum perlu, dan berapa biayanya.';
const published = '2026-12-09';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const rupiah = (p) => `${p.prefix ? `${p.prefix.toLowerCase()} ` : ''}${p.price}`;

const comparison = [
  ['Siapa yang memegang kendali', 'Platform. Aturan dan tampilan bisa berubah kapan saja.', 'Anda. Alamat, tampilan, dan isinya Anda tentukan.'],
  ['Ditemukan lewat pencarian Google', 'Terbatas. Hasil pencarian jarang menampilkan postingan.', 'Bisa, selama halamannya relevan dan dapat diindeks.'],
  ['Informasi harga, jam buka, dan lokasi', 'Tersebar di bio, sorotan, dan postingan lama.', 'Satu tempat yang rapi dan mudah dibagikan.'],
  ['Kepercayaan calon pelanggan', 'Bergantung pada jumlah pengikut dan ulasan.', 'Alamat sendiri, profil lengkap, dan kontak yang jelas.'],
  ['Biaya', 'Gratis, tetapi menyita waktu membuat konten rutin.', 'Ada biaya awal dan perpanjangan tahunan.'],
];

const sections = [
  {
    heading: 'Instagram itu berguna, tetapi Anda menumpang di sana',
    body: [
      'Banyak usaha kecil tumbuh dari Instagram, dan itu wajar. Biayanya nol, pelanggan sudah ada di sana, dan hasilnya terasa cepat.',
      'Masalahnya, akun itu bukan milik Anda. Platform bisa mengubah cara kerja algoritma, membatasi jangkauan, atau menangguhkan akun karena kesalahan yang tidak Anda sadari. Kalau itu terjadi, ribuan foto, pengikut, dan riwayat usaha ikut hilang. Website dengan alamat sendiri tidak punya risiko seperti itu.',
    ],
  },
  {
    heading: 'Orang mencari di Google sebelum membeli',
    body: [
      'Sebelum memesan atau menelepon, banyak orang mengetik nama usaha atau kebutuhan mereka di Google, misalnya "katering nasi box dekat sini" atau "klinik gigi buka Sabtu". Postingan media sosial jarang muncul di hasil seperti itu.',
      'Website dengan judul, deskripsi, dan isi yang jelas bisa tampil di sana. Kalau digabung dengan Profil Bisnis Google, usaha Anda lebih mudah ditemukan pelanggan yang memang sedang mencari.',
    ],
  },
  {
    heading: 'Website membuat usaha terlihat bisa dipercaya',
    body: [
      'Calon pelanggan baru sering ragu: usaha ini sungguhan atau tidak? Website dengan alamat sendiri, kontak lengkap, foto asli, dan keterangan layanan menjawab keraguan itu sebelum mereka bertanya.',
      'Ini penting terutama untuk usaha yang nilai transaksinya besar, seperti kontraktor, klinik, atau jasa profesional. Orang membandingkan beberapa pilihan, dan yang tampil rapi lebih mudah dipilih.',
    ],
  },
  {
    heading: 'Semua informasi ada di satu tempat',
    body: [
      'Di media sosial, harga ada di satu postingan, jam buka di postingan lain, dan cara memesan di bio. Pelanggan harus menggulir dan bertanya berulang kali, dan Anda menjawab pertanyaan yang sama setiap hari.',
      'Website mengumpulkan semuanya: layanan, harga atau kisaran harga, jam buka, lokasi, dan tombol WhatsApp. Pertanyaan yang masuk pun lebih terarah.',
    ],
  },
  {
    heading: 'Data pesanan dan pelanggan menjadi milik Anda',
    body: [
      'Lewat formulir di website, pesanan bisa tercatat langsung ke tempat yang Anda kontrol, misalnya spreadsheet. Anda tidak perlu mencari pesanan di antara ratusan pesan DM.',
      'Daftar pelanggan yang Anda kumpulkan sendiri juga tidak hilang kalau akun media sosial bermasalah.',
    ],
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  datePublished: published,
  dateModified: published,
  inLanguage: 'id-ID',
  mainEntityOfPage: `${site.url}${path}`,
  image: `${site.url}/images/artikel/sampul-google.webp`,
  author: { '@type': 'Organization', name: site.name, url: site.url },
  publisher: { '@type': 'Organization', name: site.name, url: site.url },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Beranda', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${site.url}/artikel/kenapa-umkm-perlu-website` },
  ],
};

export default function Page() {
  return (
    <article>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumb} />

      <header className="night py-16 sm:py-24">
        <div className="backdrop-grid" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link href="/" className="underline">Beranda</Link> / <span aria-current="page">Artikel</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] font-bold tracking-[-0.04em] text-balance sm:text-6xl">{title}</h1>
          <p className="lead max-w-2xl">
            Media sosial membantu usaha dikenal. Website membantu usaha dipercaya dan ditemukan. Keduanya saling melengkapi.
          </p>
          <p className="mt-6 text-sm text-white/55">
            Oleh {site.name} ·{' '}
            <time dateTime={published}>9 Desember 2026</time>
          </p>
        </div>
      </header>

      <div className="section">
        <div className="container-page">
          <figure className="mb-16 max-w-4xl">
            <img
              src="/images/artikel/sampul-google.webp"
              width="1600"
              height="900"
              alt="Seseorang mengetik di laptop dengan halaman pencarian Google terbuka, secangkir kopi di sampingnya"
              fetchPriority="high"
              className="aspect-video w-full rounded-2xl object-cover"
            />
          </figure>
          <div className="max-w-2xl space-y-14">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>
                ))}
                {i === 0 && (
                  <figure className="mt-8">
                    <img
                      src="/images/artikel/instagram.webp"
                      width="1200"
                      height="800"
                      alt="Ponsel di atas meja menampilkan beranda Instagram"
                      loading="lazy"
                      className="aspect-[3/2] w-full rounded-2xl object-cover"
                    />
                  </figure>
                )}
              </section>
            ))}
          </div>

          <section className="mt-16">
            <h2 className="max-w-2xl text-2xl font-semibold tracking-[-0.02em]">Perbandingan singkat</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <caption className="sr-only">Perbandingan media sosial dan website sendiri untuk usaha kecil</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="py-3 pr-4 font-semibold">Hal yang dibandingkan</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Hanya media sosial</th>
                    <th scope="col" className="py-3 font-semibold">Website sendiri</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([label, social, web]) => (
                    <tr key={label} className="border-b border-line align-top">
                      <th scope="row" className="py-4 pr-4 font-medium">{label}</th>
                      <td className="py-4 pr-4 text-muted">{social}</td>
                      <td className="py-4 text-muted">{web}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-16 max-w-2xl space-y-14">
            <section>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">Kapan website belum perlu?</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Tidak semua usaha harus punya website hari ini. Kalau Anda baru mencoba ide, belum yakin produknya laku, dan semua pelanggan datang dari kenalan langsung, media sosial dan WhatsApp sudah cukup untuk tahap awal.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Website mulai terasa manfaatnya saat Anda ingin dicari orang yang belum mengenal Anda, menjawab pertanyaan yang sama berulang kali, atau terlihat lebih meyakinkan di depan pelanggan yang membandingkan beberapa penyedia. Perlu diingat juga bahwa website bukan jalan pintas: ia tetap perlu isi yang jelas dan waktu agar muncul di Google.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">Berapa biayanya?</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Di Pandoo Studio, biaya awal sekali bayar sudah termasuk domain, hosting, dan SSL untuk tahun pertama. Saat ini harga perkenalannya {rupiah(packages[0])} untuk Landing Page, {rupiah(packages[1])} untuk Company Profile, dan {rupiah(packages[2])} untuk Toko Online. Dari tahun kedua ada biaya perpanjangan domain, hosting, dan SSL, yang kami informasikan sebelum jatuh tempo.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Rinciannya ada di <Link href="/#harga" className="text-link">halaman paket harga</Link>. Pembayaran dilakukan bertahap, yaitu DP 50% sebelum desain dikerjakan dan pelunasan setelah website siap.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">Langkah pertama yang bisa Anda ambil</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-muted">
                <li>Tulis tiga hal yang paling sering ditanyakan pelanggan Anda.</li>
                <li>Kumpulkan foto asli produk atau tempat usaha, dan nomor WhatsApp yang aktif.</li>
                <li>Lihat contoh desain yang cocok dengan jenis usaha Anda, lalu pilih arah yang paling dekat.</li>
              </ol>
            </section>
          </div>

          <p className="mt-16 max-w-2xl text-xs leading-relaxed text-muted">
            Foto: Firmbee.com (sampul) dan Gema Saputera (Instagram), melalui{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline">Unsplash</a>.
          </p>

          <aside className="mt-8 max-w-2xl rounded-2xl bg-ink p-8 text-white">
            <h2 className="text-xl font-semibold">Ingin melihat contohnya dulu?</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Pilih desain yang paling mendekati usaha Anda. Setelah itu kami hubungi untuk membahas arah websitenya. Konsultasi awal gratis.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pesan" className="btn btn-primary">
                Pilih Desain & Pesan <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Konsultasi via WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
