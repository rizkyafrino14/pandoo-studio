import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/usaha-bersama-teman';
const title = "Mau Buka Usaha Bareng Teman? Sepakati Lima Hal Ini Sebelum Keluar Uang";
const description =
  "Hal yang perlu disepakati sebelum membuka usaha bersama teman: modal, tugas, pembagian hasil, keputusan, dan cara berpisah.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Persahabatan yang baik tidak otomatis menghasilkan kemitraan yang baik. Dua orang bisa sangat cocok sebagai teman, tetapi punya anggapan yang jauh berbeda tentang kerja keras, risiko, dan uang.",
      "Membicarakan hal yang canggung di awal adalah cara paling murah untuk melindungi usaha sekaligus pertemanannya."
    ]
  },
  {
    "h": "Siapa memasukkan apa",
    "p": [
      "Tulis modal masing-masing: uang, peralatan, tempat, dan tenaga. Kalau seseorang menyumbang motor atau mesin, sepakati nilainya dan apakah barang itu kembali kepadanya bila usaha berhenti.",
      "Sepakati juga apa yang terjadi bila modal habis. Apakah semua wajib menambah, atau usaha ditutup?"
    ]
  },
  {
    "h": "Siapa mengerjakan apa",
    "p": [
      "Sumber kesal yang paling umum adalah perasaan bahwa satu orang bekerja lebih banyak. Bagi tugas secara tertulis, termasuk jam kerja yang diharapkan.",
      "Kalau seseorang bekerja setiap hari dan yang lain hanya menanam modal, beri yang bekerja upah tetap sebagai biaya usaha. Laba dibagi setelah upah itu dibayar."
    ],
    "example": "Modal: Andi 60%, Bima 40%. Bima jaga toko, upah Rp 1.800.000/bulan. Sisa laba setelah cadangan dibagi 60:40.",
    "iklan": [
      "Usaha baru, alamat baru",
      "Pandoo Studio membantu usaha yang baru berdiri punya website sederhana dengan domain atas nama pemiliknya sendiri."
    ]
  },
  {
    "h": "Siapa yang memutuskan",
    "p": [
      "Tentukan batasnya. Misalnya belanja di bawah lima ratus ribu boleh diputuskan sendiri, di atas itu harus berdua, dan berutang atas nama usaha selalu harus berdua.",
      "Buat satu rekening atau pencatatan khusus usaha yang bisa dilihat semua mitra. Keterbukaan angka mencegah kecurigaan tumbuh."
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan usaha kecil"
    ]
  },
  {
    "h": "Bagaimana kalau berpisah",
    "p": [
      "Ini bagian yang paling sering dilewati. Tulis apa yang terjadi bila salah satu ingin keluar, siapa yang berhak atas nama usaha, akun media sosial, dan resepnya, serta bagaimana bagiannya dibayar.",
      "Tanda tangani berdua, beri tanggal, dan masing-masing simpan salinan. Untuk modal yang besar, bawalah ke notaris. Mudah-mudahan kertas itu tidak pernah perlu dibuka lagi."
    ]
  },
  {
    "h": "Coba dulu dalam skala kecil",
    "p": [
      "Sebelum menyewa tempat setahun, kerjakan usahanya bersama selama dua atau tiga bulan dalam bentuk paling ringan: buka pesanan di akhir pekan, ikut bazar, atau berjualan dari rumah salah satu.",
      "Masa itu akan memperlihatkan hal yang tidak muncul dalam obrolan. Siapa yang datang tepat waktu, siapa yang tahan melayani pelanggan rewel, dan bagaimana kalian berdua bersikap ketika dagangan tidak habis."
    ]
  },
  {
    "h": "Jadwalkan waktu untuk tidak sepakat",
    "p": [
      "Perselisihan kecil yang dipendam berbulan-bulan cenderung keluar sekaligus. Sediakan setengah jam setiap bulan khusus untuk membahas usaha: angkanya, tugas masing-masing, dan apa yang mengganjal.",
      "Pisahkan percakapan itu dari waktu berteman. Kalau setiap nongkrong berubah menjadi rapat dan setiap rapat berubah menjadi curhat, dua-duanya akan terasa melelahkan."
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
      intro={"Semuanya terasa mudah saat idenya masih dibicarakan di warung kopi. Ujian sebenarnya datang pada bulan pertama usaha itu rugi."}
      cover={{ src: '/images/artikel/usaha-bareng-teman.webp', alt: "Dua orang berjabat tangan di atas meja kayu" }}
      credit="Foto oleh Rock Staar di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
