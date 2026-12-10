import Link from 'next/link';
import ArticleLayout from '@/components/ArticleLayout';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/info-wajib-website-usaha';
const title = '5 Info Wajib di Website Usaha agar Pembeli Tidak Ragu';
const description =
  'Lima informasi yang dicari calon pembeli sebelum memutuskan: harga, jam buka, lokasi, foto dan ulasan, serta cara memesan, lengkap dengan contoh cara menulisnya.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const items = [
  {
    h: '1. Harga',
    why: 'Tanpa harga, calon pembeli harus bertanya dulu. Sebagian mau bertanya, sebagian lagi pindah mencari usaha lain yang harganya sudah jelas.',
    how: 'Tulis harga produk atau layanan utama. Kalau harganya tergantung ukuran atau permintaan, tulis harga awalnya.',
    example: 'Nasi box mulai Rp 25.000, minimal 20 kotak.',
  },
  {
    h: '2. Jam buka',
    why: 'Orang yang datang saat toko tutup akan kecewa, dan belum tentu kembali.',
    how: 'Tulis hari dan jam secara lengkap, termasuk hari libur. Perbarui setiap kali ada perubahan, misalnya saat Lebaran.',
    example: 'Senin–Sabtu 08.00–20.00. Minggu tutup.',
  },
  {
    h: '3. Lokasi atau area layanan',
    why: 'Calon pembeli ingin tahu apakah usaha Anda terjangkau sebelum memikirkan hal lain.',
    how: 'Cantumkan alamat lengkap, patokan yang mudah dikenali, dan tombol petunjuk arah. Untuk usaha tanpa toko, sebutkan daerah yang dilayani.',
    example: 'Jl. Contoh No. 12, sebelah apotek. Antar untuk wilayah kota dan sekitarnya.',
  },
  {
    h: '4. Foto asli dan ulasan',
    why: 'Pembeli belum pernah mencoba produk Anda. Foto dan pengalaman orang lain membantu mereka percaya.',
    how: 'Pakai foto produk dan tempat Anda sendiri dengan cahaya yang cukup. Tampilkan ulasan hanya dari pelanggan yang benar-benar ada, dengan izin mereka.',
    example: 'Foto kue yang baru matang, difoto dekat jendela pada pagi hari.',
  },
  {
    h: '5. Cara memesan',
    why: 'Setelah tertarik, pembeli perlu langkah berikutnya yang jelas. Semakin berbelit, semakin besar kemungkinan batal.',
    how: 'Sediakan satu tombol utama, biasanya WhatsApp, dan jelaskan apa yang perlu dikirim saat memesan.',
    example: 'Pesan lewat WhatsApp: kirim nama, jumlah, dan tanggal acara.',
  },
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-10"
      intro="Calon pembeli sering sudah tertarik, lalu berhenti karena ada yang tidak mereka temukan. Lima informasi ini sebaiknya terlihat tanpa perlu ditanyakan."
      cover={{ src: '/images/artikel/info-wajib.webp', alt: 'Ruang duduk sebuah kedai kopi' }}
      credit="Foto dari Unsplash."
    >
      <div className="max-w-2xl space-y-14">
        {items.map((i) => (
          <section key={i.h}>
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{i.h}</h2>
            <p className="mt-4 leading-relaxed text-muted">{i.why}</p>
            <p className="mt-4 leading-relaxed text-muted">{i.how}</p>
            <p className="mt-4 border-l-4 border-accent pl-4 leading-relaxed">Contoh: {i.example}</p>
          </section>
        ))}

        <section>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Cek dalam satu menit</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Buka profil atau website usaha Anda dari ponsel, seolah Anda pembeli baru. Coba temukan kelima informasi di atas. Yang sulit ditemukan itulah yang perlu dibenahi lebih dulu. Anda bisa memulainya dari{' '}
            <Link href="/artikel/daftar-usaha-di-google" className="text-link">profil usaha di Google</Link> yang gratis.
          </p>
        </section>
      </div>
    </ArticleLayout>
  );
}
