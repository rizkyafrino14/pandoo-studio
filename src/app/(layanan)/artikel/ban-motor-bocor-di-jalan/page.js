import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/ban-motor-bocor-di-jalan';
const title = "Ban Motor Bocor di Jalan Malam-Malam: Cara Menepi dan Tidak Kena Getok Harga";
const description =
  "Langkah saat ban motor bocor di jalan: menepi dengan aman, memilih tambal atau ganti, menghindari modus, dan bawaan darurat.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Ban bocor adalah gangguan kecil yang bisa menjadi besar kalau ditangani dengan panik. Urutannya: selamat dulu, ban kemudian, harga setelah itu."
    ]
  },
  {
    "h": "Menepi dengan benar",
    "p": [
      "Jangan mengerem mendadak atau membelokkan setang dengan kasar. Lepas gas perlahan, pegang setang dengan mantap, beri tanda, lalu menepi.",
      "Berhenti di tempat terang dan jauh dari lajur kendaraan. Hindari tikungan dan bawah jembatan yang gelap."
    ]
  },
  {
    "h": "Jangan dipaksa jalan",
    "p": [
      "Menaiki motor dengan ban kempis dapat merusak ban dalam, ban luar, sampai pelek, dan kendalinya berbahaya. Tuntun ke tambal ban terdekat.",
      "Kalau jauh atau jalannya rawan, telepon keluarga, atau cari layanan tambal panggilan lewat peta di ponsel. Kirim lokasi Anda ke orang rumah."
    ],
    "example": "Ban bocor di Jl. Sudirman depan SPBU, saya aman, sedang nunggu tambal panggilan. Ini lokasi saya."
  },
  {
    "h": "Tambal atau ganti",
    "p": [
      "Lubang kecil akibat paku biasanya bisa ditambal. Sobekan besar, kebocoran di dekat pentil, atau ban dalam yang sudah penuh tambalan lebih baik diganti.",
      "Untuk ban tubeless, lubang di dinding samping umumnya tidak layak ditambal. Minta melihat sendiri kerusakannya sebelum memutuskan."
    ],
    "iklan": [
      "Tambal ban 24 jam? Pastikan orang tahu",
      "Satu halaman dengan lokasi, jam buka, dan tombol telepon bisa menjadi penolong bagi pengendara dan pelanggan baru bagi Anda. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Tanya harga di awal",
    "p": [
      "Sebelum alat menyentuh ban, tanyakan harga tambal dan harga ban dalam baru. Perhatikan selama pengerjaan, karena ada modus melubangi ban supaya terlihat perlu diganti.",
      "Minta ban lama dikembalikan kepada Anda bila diganti. Mayoritas tukang tambal bekerja jujur, dan bertanya dengan sopan tidak akan menyinggung mereka."
    ]
  },
  {
    "h": "Persiapan supaya tidak terulang",
    "p": [
      "Cek tekanan angin seminggu sekali sesuai angka di stiker atau buku motor, dan lihat alur ban. Ban yang sudah halus licin di jalan basah dan lebih mudah bocor.",
      "Simpan di bagasi: jas hujan, senter kecil, dan uang darurat. Pastikan ponsel punya cukup baterai sebelum perjalanan malam."
    ],
    "baca": [
      "/artikel/motor-mogok-setelah-banjir",
      "Yang dilakukan saat motor mogok karena banjir"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-18"
      intro={"Setang tiba-tiba terasa berat dan bagian belakang motor menggeliat. Pukul sembilan malam, gerimis, dan bengkel terdekat entah di mana."}
      cover={{ src: '/images/artikel/ban-bocor.webp', alt: "Roda sepeda motor saat matahari terbenam" }}
      credit="Foto oleh Fridi Antrack di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
