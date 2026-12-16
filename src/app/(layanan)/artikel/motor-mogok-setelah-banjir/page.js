import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/motor-mogok-setelah-banjir';
const title = "Motor Mogok Setelah Terjang Banjir: Jangan Langsung Distarter";
const description =
  "Yang perlu dilakukan saat motor mogok karena banjir: jangan distarter, periksa oli dan filter, serta kapan harus ke bengkel.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Reaksi paling alami adalah menekan starter berulang-ulang. Justru itu yang dapat mengubah perbaikan murah menjadi turun mesin. Bila air sudah masuk ke ruang bakar, memaksa mesin berputar bisa merusak komponen di dalamnya."
    ]
  },
  {
    "h": "Di lokasi",
    "p": [
      "Matikan kontak dan dorong motor ke tempat yang lebih tinggi dan aman. Dahulukan diri sendiri: arus air yang deras, lubang yang tak terlihat, dan kabel listrik yang jatuh jauh lebih berbahaya daripada kehilangan motor.",
      "Kalau air bergerak kencang atau ada kabel di genangan, tinggalkan motornya dan menjauh."
    ]
  },
  {
    "h": "Sebelum menyalakan lagi",
    "p": [
      "Periksa oli. Warna yang berubah seperti kopi susu menandakan air tercampur, dan mesin tidak boleh dinyalakan sampai olinya diganti.",
      "Periksa juga filter udara, knalpot, dan busi. Untuk matik, bagian CVT sering ikut kemasukan air. Kalau Anda tidak terbiasa membongkar, berhenti di sini dan bawa ke bengkel."
    ],
    "example": "Ke bengkel, sebutkan: motor mati di genangan setinggi betis, belum distarter lagi, oli belum dicek. Informasi itu mempercepat pemeriksaan."
  },
  {
    "h": "Beberapa hari sesudahnya",
    "p": [
      "Motor yang menyala lagi belum tentu sehat. Perhatikan rem yang kurang menggigit, suara dari roda, dan lampu indikator yang tidak biasa. Laher, rantai, dan sambungan listrik bisa bermasalah belakangan.",
      "Minta bengkel menjelaskan apa yang diganti dan simpan notanya."
    ],
    "iklan": [
      "Punya bengkel? Orang mencari Anda saat hujan",
      "Halaman dengan alamat, jam buka, dan tombol telepon membuat pengendara yang mogok bisa menemukan bengkel Anda. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Cara menghindarinya",
    "p": [
      "Sebagai patokan, jangan menerobos air yang dalamnya sudah mendekati as roda atau yang dasarnya tidak terlihat. Lihat dulu kendaraan lain, atau tunggu surut.",
      "Terlambat satu jam bisa dijelaskan kepada atasan atau pelanggan. Banyak hal lain tidak bisa diulang."
    ],
    "baca": [
      "/artikel/jualan-di-musim-hujan",
      "Persiapan jualan di musim hujan"
    ]
  },
  {
    "h": "Hati-hati dengan tawaran di lokasi",
    "p": [
      "Di dekat genangan sering ada orang yang menawarkan bantuan. Banyak yang tulus membantu mendorong. Ada pula yang langsung membongkar lalu menyebut tarif besar setelah selesai.",
      "Sebelum siapa pun menyentuh mesin, tanyakan apa yang akan dikerjakan dan berapa biayanya. Kalau ragu, dorong motor ke bengkel yang Anda kenal atau telepon keluarga untuk menjemput."
    ]
  },
  {
    "h": "Kalau motor itu alat kerja",
    "p": [
      "Bagi pengemudi, kurir, dan pedagang keliling, motor yang di bengkel berarti penghasilan berhenti. Siapkan sedikit dana servis terpisah, khususnya menjelang musim hujan.",
      "Simpan juga nomor dua bengkel dan satu teman yang bisa meminjamkan kendaraan atau mengambil alih antaran. Kabari pelanggan segera bila ada pesanan yang akan mundur."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-17"
      intro={"Air ternyata lebih dalam dari kelihatannya. Di tengah genangan, mesin terbatuk dua kali lalu diam."}
      cover={{ src: '/images/artikel/motor-banjir.webp', alt: "Pengendara motor melintasi jalan yang tergenang" }}
      credit="Foto oleh Aldward Castillo di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
