import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/memilih-tukang-servis-rumah';
const title = "Mau Renovasi Kecil atau Panggil Tukang? Sepakati Lima Hal Ini Sebelum Bongkar";
const description =
  "Cara memilih tukang bangunan atau servis rumah yang amanah: membandingkan rincian kerja, sistem harian vs borongan, aturan bahan, dan termin pembayaran.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Hampir semua orang pernah mendengar cerita renovasi rumah yang molor berminggu-minggu, biaya membengkak dua kali lipat, atau tukang menghilang saat pekerjaan baru setengah jalan.",
      "Sebagian besar perselisihan sebenarnya bukan karena niat buruk semata, melainkan karena kesepakatan di awal hanya berupa obrolan lisan yang terlalu singkat."
    ]
  },
  {
    "h": "Minta rincian pekerjaan sebelum menyepakati harga",
    "p": [
      "Jangan hanya bertanya “habis berapa, Pak?” lalu setuju pada satu angka bulat. Minta tukang datang melihat lokasi dan menuliskan pekerjaan apa saja yang termasuk: bongkar, pasang, acian, pengecatan, sampai pembersihan puing.",
      "Bandingkan minimal dua orang atau dua tim yang direkomendasikan tetangga atau kenalan yang pernah memakai jasanya — bukan hanya dari harga termurah, tetapi kejelasan penjelasannya."
    ],
    "example": "Tulis di chat WhatsApp: “Pekerjaan: ganti 12 lembar plafon ruang tamu, dempul, dan cat putih 2 lapis. Mulai Senin, perkiraan selesai Kamis.”"
  },
  {
    "h": "Pahami beda sistem harian dan borongan",
    "p": [
      "Sistem harian cocok untuk perbaikan kecil yang sulit ditebak tingkat kerumitannya, tetapi Anda perlu aktif memantau perkembangan tiap hari. Sistem borongan jasa (atau borongan penuh dengan material) memberi kepastian total biaya di awal, asalkan spesifikasi bahannya ditulis jelas.",
      "Jika memilih borongan dengan material, sebutkan merek atau kelas bahan yang disepakati agar tidak terjadi selisih paham soal kualitas cat, keramik, atau pipa."
    ]
  },
  {
    "h": "Beli bahan utama sendiri bila memungkinkan",
    "p": [
      "Untuk pekerjaan di sekitar rumah yang dekat toko bangunan, membeli bahan utama sendiri (atau membayar langsung nota resmi dari toko) menjaga pengeluaran tetap transparan.",
      "Biarkan tukang mengirim daftar kebutuhan bahan sehari sebelumnya agar pekerjaan tidak berhenti di tengah hari hanya karena kurang sekrup atau semen."
    ],
    "iklan": [
      "Jasa Anda dipercaya saat alur kerjanya tertulis jelas",
      "Untuk kontraktor dan jasa servis rumah, website dengan daftar layanan dan cara kerja bertahap membuat calon klien lebih yakin sejak awal. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Atur pembayaran bertahap sesuai progres, bukan waktu",
    "p": [
      "Jangan membayar lunas di muka dan hindari memberi uang muka terlalu besar untuk jasa tenaga saja. Gunakan sistem termin berdasarkan hasil nyata di lapangan.",
      "Sisakan porsi terakhir (misalnya 20%–30%) untuk dibayar hanya setelah seluruh pekerjaan selesai dicek bersama — termasuk keran tidak menetes, pintu bisa ditutup rapat, dan sisa puing sudah dirapikan."
    ]
  },
  {
    "h": "Catat perubahan tambahan di tengah jalan",
    "p": [
      "Di tengah renovasi, sering muncul permintaan tambahan seperti “sekalian perbaiki keran belakang”. Selalu tanyakan dan sepakati biaya tambahannya saat itu juga lewat chat agar tidak menjadi kejutan saat penagihan akhir.",
      "Kesepakatan tertulis yang singkat menjaga hubungan baik Anda dengan tukang sampai pekerjaan benar-benar tuntas."
    ],
    "baca": [
      "/artikel/jamur-dinding-dan-plafon-lembap",
      "Cara membedakan dinding lembap biasa dengan rembesan bocor"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-20"
      intro={"Renovasi kecil sering membengkak bukan karena tukangnya nakal, melainkan karena batas kerja, bahan, dan terminnya tidak pernah ditulis."}
      cover={{ src: '/images/artikel/pilih-tukang.webp', alt: "Peralatan tukang dan perkakas kayu di bengkel kerja" }}
      credit="Foto oleh Christoph Braun (CC0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
