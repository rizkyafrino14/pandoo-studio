import Link from 'next/link';
import ArticleLayout from '@/components/ArticleLayout';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/daftar-usaha-di-google';
const title = 'Cara Mendaftarkan Usaha di Google agar Muncul di Maps';
const description =
  'Langkah mendaftarkan usaha di Profil Bisnis Google secara gratis: yang perlu disiapkan, proses verifikasi, dan cara merawat profil agar tetap berguna.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const prepare = [
  'Nama usaha, persis seperti yang dipakai di papan nama atau kemasan',
  'Alamat lengkap, atau daerah layanan kalau Anda tidak menerima tamu',
  'Nomor telepon atau WhatsApp yang aktif',
  'Jam buka',
  'Beberapa foto asli: tampak depan, bagian dalam, dan produk',
];

const steps = [
  ['Buka Profil Bisnis Google', 'Kunjungi google.com/business lalu masuk dengan akun Google yang akan terus Anda pakai untuk usaha.'],
  ['Isi nama dan kategori', 'Pilih kategori yang paling tepat, misalnya “Kedai kopi” atau “Bengkel motor”. Kategori memengaruhi pencarian apa saja yang menampilkan usaha Anda.'],
  ['Tentukan lokasi', 'Kalau pembeli datang ke tempat Anda, masukkan alamat. Kalau Anda yang mendatangi atau mengirim, pilih daerah layanan.'],
  ['Tambahkan kontak', 'Isi nomor telepon dan alamat website kalau sudah punya.'],
  ['Selesaikan verifikasi', 'Google menentukan cara verifikasinya, misalnya lewat video yang menunjukkan lokasi dan kegiatan usaha. Ikuti petunjuk di layar dan tunggu hasil pemeriksaannya.'],
  ['Lengkapi profil', 'Setelah terverifikasi, tambahkan jam buka, foto, deskripsi singkat, dan daftar produk atau layanan.'],
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-10"
      intro="Profil Bisnis Google membuat usaha Anda bisa tampil di Google Search dan Google Maps. Pendaftarannya gratis dan bisa dikerjakan sendiri."
      cover={{ src: '/images/artikel/daftar-google.webp', alt: 'Pintu masuk sebuah kedai' }}
      credit="Foto dari Unsplash."
    >
      <div className="max-w-2xl space-y-14">
        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Siapkan ini dulu</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-muted">
            {prepare.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Langkah pendaftaran</h2>
          <ol className="mt-6 border-t border-line">
            {steps.map(([k, v], i) => (
              <li key={k} className="border-b border-line py-4">
                <h3 className="font-semibold">
                  {i + 1}. {k}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{v}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Setelah profil tayang</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Perbarui jam buka saat ada hari libur, tambahkan foto baru sesekali, dan balas ulasan dengan sopan, termasuk yang kurang baik. Minta ulasan kepada pelanggan yang memang pernah membeli. Hindari ulasan palsu, karena melanggar aturan Google dan bisa membuat profil dibatasi.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Urutan usaha di hasil pencarian ditentukan Google, di antaranya dari kesesuaian dengan kata yang dicari, jarak, dan seberapa dikenal usaha tersebut. Tidak ada pihak yang bisa menjamin posisi teratas.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Apakah masih perlu website?</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Profil Google cocok untuk informasi dasar. Website memberi ruang lebih untuk menjelaskan produk, harga, dan cara memesan dengan susunan Anda sendiri. Keduanya saling melengkapi. Baca juga <Link href="/artikel/info-wajib-website-usaha" className="text-link">5 info wajib di website usaha</Link>.
          </p>
        </section>
      </div>
    </ArticleLayout>
  );
}
