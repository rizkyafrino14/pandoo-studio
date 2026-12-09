import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/seo';
import { packages } from '@/lib/content';

const path = '/jasa-company-profile';

export const metadata = pageMetadata({
  path,
  title: 'Jasa Website Company Profile Profesional | Pandoo Studio',
  description:
    `Jasa pembuatan website company profile ${packages[1].specs.pages.toLowerCase()}, domain .com/.id, email bisnis, panel konten, SEO, dan Search Console. ${packages[1].price}.`,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      crumb="Jasa Company Profile"
      title="Jasa Website Company Profile untuk Bisnis yang Ingin Dipercaya"
      intro="Tampilkan legalitas, layanan, dan portofolio perusahaan Anda dalam website yang rapi dan siap dikirim ke calon klien."
      packageIndex={1}
      sections={[
        {
          heading: 'Struktur Halaman yang Disarankan',
          text: 'Beranda, Tentang Perusahaan, Layanan, Portofolio atau Galeri Proyek, dan Kontak. Susunan ini bisa disesuaikan dengan cara calon klien Anda mengambil keputusan.',
        },
        {
          heading: 'SEO Dasar Sejak Awal',
          text: 'Setiap halaman mendapat judul dan deskripsi sendiri, sitemap, serta pendaftaran ke Google Search Console agar Anda bisa memantau bagaimana halaman diindeks.',
        },
      ]}
      audience={['Kontraktor, konsultan, dan vendor B2B', 'Klinik, lembaga pendidikan, dan yayasan', 'Startup yang butuh halaman resmi untuk mitra']}
    />
  );
}
