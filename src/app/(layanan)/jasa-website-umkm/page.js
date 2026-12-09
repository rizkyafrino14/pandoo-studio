import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/seo';
import { packages } from '@/lib/content';

const path = '/jasa-website-umkm';

export const metadata = pageMetadata({
  path,
  title: 'Jasa Website UMKM yang Mudah Dikelola | Pandoo Studio',
  description:
    `Jasa pembuatan website UMKM mulai ${packages[0].price}: cepat di HP, terhubung WhatsApp, gratis domain 1 tahun, dan dipandu tanpa istilah teknis.`,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      crumb="Jasa Website UMKM"
      title="Jasa Pembuatan Website UMKM yang Rapi dan Mudah Dikelola"
      intro="Bawa usaha Anda tampil di Google tanpa harus paham koding. Kami menyiapkan website ringan yang mengarahkan pengunjung langsung ke WhatsApp Anda."
      packageIndex={0}
      sections={[
        {
          heading: 'Kenapa UMKM Perlu Website?',
          text: 'Media sosial bagus untuk menyapa pelanggan, tetapi website menjadi rumah resmi bisnis Anda: produk, harga, jam buka, dan lokasi tersusun di satu tempat yang bisa ditemukan lewat pencarian Google.',
        },
        {
          heading: 'Yang Kami Bantu',
          text: 'Kami membantu menyusun teks, merapikan foto produk di halaman, memasang tombol pesan WhatsApp, dan memandu cara memperbarui informasi setelah website online.',
        },
      ]}
      audience={['Warung makan, kedai kopi, dan katering', 'Toko dan produsen rumahan', 'Jasa lokal seperti laundry, bengkel, dan salon']}
    />
  );
}
