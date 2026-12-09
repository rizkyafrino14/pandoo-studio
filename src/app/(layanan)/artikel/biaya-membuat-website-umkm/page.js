import Link from 'next/link';
import ArticleLayout from '@/components/ArticleLayout';
import { pageMetadata } from '@/lib/seo';
import { launch, packages } from '@/lib/content';

const path = '/artikel/biaya-membuat-website-umkm';
const title = 'Berapa Biaya Membuat Website untuk UMKM? Ini Rinciannya';
const description =
  'Rincian biaya membuat website untuk UMKM: komponen yang dibayar, hal yang membuat harga naik atau turun, biaya yang sering terlewat, dan cara membandingkan penawaran.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const components = [
  ['Domain', 'Alamat website Anda, misalnya namausaha.com. Dibayar per tahun.'],
  ['Hosting', 'Tempat file website disimpan agar bisa dibuka kapan saja. Juga dibayar per tahun.'],
  ['SSL', 'Gembok di samping alamat yang menandakan koneksi aman. Banyak penyedia menyertakannya dalam paket.'],
  ['Desain', 'Tampilan halaman. Bisa memakai template jadi atau dirancang khusus untuk usaha Anda.'],
  ['Pengembangan', 'Pembuatan halaman dan fitur, seperti formulir, tombol WhatsApp, katalog, atau keranjang belanja.'],
  ['Konten', 'Teks dan foto. Ada yang disiapkan sendiri oleh pemilik usaha, ada yang dibantu penyedia.'],
  ['SEO dasar', 'Pengaturan agar halaman bisa dibaca dan didaftarkan di Google.'],
  ['Perawatan', 'Perpanjangan tahunan dan perbaikan setelah website selesai.'],
];

const factors = [
  ['Jumlah halaman', 'Satu halaman promosi jauh lebih sederhana daripada website dengan lima atau sepuluh halaman.'],
  ['Desain khusus atau template', 'Desain yang dirancang dari nol membutuhkan waktu lebih banyak daripada menyesuaikan template.'],
  ['Fitur', 'Katalog, keranjang, pembayaran, atau halaman login menambah pekerjaan dan biaya.'],
  ['Kesiapan konten', 'Kalau teks dan foto sudah siap, pekerjaan lebih cepat. Kalau belum, ada waktu tambahan untuk menyusunnya.'],
  ['Waktu pengerjaan', 'Permintaan yang harus selesai sangat cepat biasanya dihargai lebih tinggi.'],
];

const questions = [
  'Berapa biaya perpanjangan di tahun kedua, dan apa saja yang diperpanjang?',
  'Domain dan hosting atas nama siapa? Apakah saya bisa memindahkannya kalau suatu saat ingin ganti penyedia?',
  'Berapa kali revisi yang termasuk dalam harga, dan berapa biaya revisi berikutnya?',
  'Apa yang terjadi kalau ada kerusakan setelah website selesai? Berapa lama masa garansinya?',
  'Siapa yang menyiapkan teks dan foto, dan apakah itu sudah termasuk?',
  'Bagaimana pembayarannya: bertahap atau lunas di awal?',
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-10"
      intro="Harganya bisa sangat berbeda karena yang dibeli memang berbeda. Memahami komponennya membuat Anda bisa membandingkan penawaran dengan adil."
      cover={{ src: '/images/artikel/biaya-website.webp', alt: 'Daftar rincian biaya website: domain, hosting, SSL, desain, konten, SEO dasar, dan perawatan tahunan' }}
    >
      <div className="max-w-2xl space-y-14">
        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Dua jenis biaya: awal dan tahunan</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Biaya website terbagi dua. Pertama, biaya awal, yaitu pembuatan desain dan halaman yang dibayar sekali. Kedua, biaya tahunan untuk menjaga website tetap aktif, terutama domain dan hosting.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Kesalahan yang sering terjadi adalah hanya melihat biaya awal. Website yang terlihat murah di awal bisa menjadi mahal kalau biaya tahun keduanya tidak dijelaskan sejak awal.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Apa saja yang Anda bayar</h2>
          <dl className="mt-6 border-t border-line">
            {components.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Yang membuat harga naik atau turun</h2>
          <dl className="mt-6 border-t border-line">
            {factors.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="max-w-2xl text-2xl font-semibold tracking-[-0.02em]">Contoh: paket di Pandoo Studio</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Sebagai gambaran, berikut paket kami. Biaya awal dibayar sekali dan sudah termasuk domain, hosting, dan SSL untuk tahun pertama. Dari tahun kedua ada biaya perpanjangan.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">Perbandingan paket Pandoo Studio</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-4 font-semibold">Paket</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Biaya awal</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Halaman</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Pengerjaan</th>
                <th scope="col" className="py-3 font-semibold">Perpanjangan</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((p) => (
                <tr key={p.id} className="border-b border-line align-top">
                  <th scope="row" className="py-4 pr-4 font-medium">{p.name}</th>
                  <td className="py-4 pr-4">
                    {p.prefix && <span className="text-muted">{p.prefix.toLowerCase()} </span>}
                    {p.price}
                    {p.normalPrice && (
                      <span className="block text-xs text-muted">
                        normal <s>{p.normalPrice}</s>
                      </span>
                    )}
                  </td>
                  <td className="py-4 pr-4 text-muted">{p.specs.pages}</td>
                  <td className="py-4 pr-4 text-muted">{p.specs.duration}</td>
                  <td className="py-4 text-muted">{p.specs.renewal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {launch.active && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{launch.note}</p>}
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Rincian lengkap tiap paket ada di <Link href="/#harga" className="text-link">halaman paket harga</Link>.
        </p>
      </section>

      <div className="mt-14 max-w-2xl space-y-14">
        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Pertanyaan yang perlu diajukan sebelum memesan</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Ajukan pertanyaan ini ke penyedia mana pun, termasuk kami. Jawaban yang jelas dan tertulis adalah tanda penyedia yang bisa dipercaya.
          </p>
          <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-muted">
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Cara menentukan anggaran</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Mulailah dari tujuan, bukan dari harga. Kalau Anda hanya perlu satu halaman untuk iklan atau promosi, landing page sudah cukup. Kalau Anda ingin tampil sebagai usaha yang mapan dengan beberapa halaman, company profile lebih sesuai. Kalau pelanggan perlu memesan langsung, baru toko online diperlukan.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Lebih baik memulai dari paket yang sesuai kebutuhan sekarang, lalu menambah fitur saat usaha sudah menuntutnya. Website yang terlalu besar di awal sering membuat biaya membengkak tanpa manfaat yang jelas.
          </p>
        </section>
      </div>
    </ArticleLayout>
  );
}
