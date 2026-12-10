import Link from 'next/link';
import ArticleLayout from '@/components/ArticleLayout';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/domain-dan-hosting';
const title = 'Domain dan Hosting: Apa Bedanya dan Apa yang Perlu Dicek';
const description =
  'Penjelasan sederhana tentang domain dan hosting untuk pemilik usaha: cara memilih nama, akhiran yang umum, biaya tahunan, dan hal yang perlu dipastikan agar tetap bisa dipindahkan.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const endings = [
  ['.com', 'Paling dikenal dan terbuka untuk siapa saja.'],
  ['.id', 'Identitas Indonesia yang pendek. Pendaftarannya meminta data identitas.'],
  ['.co.id', 'Ditujukan untuk badan usaha, sehingga meminta dokumen legalitas.'],
  ['.my.id', 'Pilihan hemat untuk usaha perorangan atau yang baru mulai.'],
  ['.web.id', 'Pilihan hemat lain dengan syarat yang ringan.'],
];

const checks = [
  'Domain didaftarkan atas nama dan email siapa?',
  'Apakah saya bisa memindahkannya kalau ingin ganti penyedia?',
  'Berapa biaya perpanjangan tahunan, bukan hanya harga tahun pertama?',
  'Siapa yang mengingatkan sebelum jatuh tempo?',
  'Apakah file website bisa saya minta?',
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-10"
      intro="Dua istilah ini selalu muncul saat memesan website. Domain adalah alamatnya, hosting adalah tempat menyimpan isinya."
      cover={{ src: '/images/artikel/domain-hosting.webp', alt: 'Toko kerajinan anyaman dengan produk tersusun di rak' }}
      credit="Foto dari Unsplash."
    >
      <div className="max-w-2xl space-y-14">
        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Bayangkan sebuah toko</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Domain seperti alamat toko, misalnya namausaha.com. Hosting seperti bangunan tempat barang disimpan. Alamat tanpa bangunan tidak ada isinya, dan bangunan tanpa alamat sulit ditemukan. Keduanya dibayar per tahun.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Memilih nama domain</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Pilih nama yang pendek, mudah diucapkan, dan mudah diketik. Hindari angka dan tanda hubung kalau memungkinkan, karena sering salah ketik saat disebutkan lisan. Cek juga apakah nama yang sama sudah dipakai sebagai merek orang lain.
          </p>
          <dl className="mt-6 border-t border-line">
            {endings.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 leading-relaxed text-muted">Syarat dan harga tiap akhiran bisa berubah, jadi cek di penyedia domain saat mendaftar.</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Pastikan sebelum membayar</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-muted">
            {checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-muted">
            Simpan jawabannya secara tertulis. Domain yang tidak diperpanjang bisa lepas dan didaftarkan orang lain. Untuk gambaran biayanya, baca <Link href="/artikel/biaya-membuat-website-umkm" className="text-link">rincian biaya membuat website</Link>.
          </p>
        </section>
      </div>
    </ArticleLayout>
  );
}
