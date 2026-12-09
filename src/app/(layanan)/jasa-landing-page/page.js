import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/seo';
import { packages } from '@/lib/content';

const path = '/jasa-landing-page';

export const metadata = pageMetadata({
  path,
  title: 'Jasa Landing Page Cepat untuk Promosi & Iklan | Pandoo Studio',
  description:
    `Jasa pembuatan landing page 1 halaman untuk iklan dan promosi: responsif, tombol WhatsApp, gratis domain, selesai 3 hari kerja. ${packages[0].price}.`,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      crumb="Jasa Landing Page"
      title="Jasa Landing Page yang Fokus Mengubah Pengunjung Jadi Pelanggan"
      intro="Satu halaman, satu tujuan. Cocok sebagai tujuan iklan, peluncuran produk, atau katalog ringkas yang dibagikan lewat tautan."
      packageIndex={0}
      sections={[
        {
          heading: 'Alur Halaman yang Terarah',
          text: 'Kami menyusun masalah pelanggan, solusi yang Anda tawarkan, bukti, harga, dan tombol aksi dalam urutan yang mudah diikuti.',
        },
        {
          heading: 'Ringan untuk Trafik Iklan',
          text: 'Pengunjung dari iklan sering memakai data seluler. Halaman statis yang ringan membantu mereka melihat penawaran Anda sebelum sempat menutup tab.',
        },
      ]}
      audience={['Peluncuran produk atau promo musiman', 'Kampanye iklan Meta, Google, atau TikTok', 'Pendaftaran acara, kelas, dan pre-order']}
    />
  );
}
