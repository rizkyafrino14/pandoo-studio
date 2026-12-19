import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/ac-kurang-dingin-tagihan-naik';
const title = "AC Kurang Dingin tapi Tagihan Listrik Naik? Cek Lima Hal Ini Sebelum Panggil Teknisi";
const description =
  "Penyebab umum AC rumah atau toko kurang dingin padahal listrik boros: filter kotor, setelan remote keliru, celah pintu, dan kapan benar-benar perlu servis.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Saat AC terasa kurang dingin, reaksi pertama kebanyakan orang adalah menurunkan suhu remote ke 16°C. Hasilnya ruangan tetap gerah, kompresor bekerja terus tanpa jeda, dan tagihan listrik akhir bulan melonjak.",
      "Sebelum langsung menuduh freon habis atau memanggil teknisi, ada beberapa pemeriksaan ringan yang bisa Anda cek sendiri dalam sepuluh menit."
    ]
  },
  {
    "h": "Satu: buka dan bersihkan saringan udara (filter)",
    "p": [
      "Debu yang menumpuk di filter unit dalam ruangan menghambat hembusan angin dingin. Mesin menyala kencang, tetapi udara dinginnya tertahan di balik debu.",
      "Matikan AC, buka penutup depannya, tarik dua saringan plastik dengan hati-hati, cuci dengan air mengalir, keringkan sempurna di tempat teduh, lalu pasang kembali. Idealnya filter dibersihkan setiap dua sampai empat minggu."
    ]
  },
  {
    "h": "Dua: cek mode di layar remote",
    "p": [
      "Tidak jarang tombol mode tertekan tanpa sengaja sehingga bergeser ke mode Fan (hanya kipas), Dry, atau Auto dengan suhu tinggi. Pastikan ikon salju (Cool) yang aktif.",
      "Atur suhu di kisaran 24°C–25°C. Angka ini cukup nyaman di iklim tropis dan membuat kompresor punya waktu istirahat saat suhu ruangan sudah tercapai."
    ],
    "example": "Menyetel suhu 16°C tidak membuat ruangan lebih cepat dingin — hanya memaksa mesin bekerja penuh jauh lebih lama."
  },
  {
    "h": "Tiga: periksa celah pintu, jendela, dan gorden",
    "p": [
      "Di toko atau ruang kerja, pintu yang sering dibiarkan sedikit terbuka atau celah besar di bawah pintu membuat udara panas terus masuk. Pasang karet penutup celah pintu (door seal) atau tirai plastik bila pintu sering keluar-masuk.",
      "Jika ruangan terkena sinar matahari siang langsung lewat kaca, tutup dengan gorden atau tirai agar beban kerja AC berkurang drastis."
    ],
    "iklan": [
      "Ruang usaha nyaman, pelanggan lebih betah",
      "Sambil merapikan kenyamanan toko fisik, pastikan toko online Anda juga mudah ditemukan di Google lewat website sendiri. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Empat: lihat kondisi unit luar (outdoor)",
    "p": [
      "Unit outdoor butuh ruang terbuka untuk membuang panas. Jika kipasnya tertutup tumpukan kardus, daun kering, atau jemuran baju, panas tidak bisa keluar dan ruangan di dalam ikut gagal dingin.",
      "Pastikan kipas outdoor berputar lancar dan jaraknya dari dinding atau barang lain tidak terhalang."
    ]
  },
  {
    "h": "Lima: kapan memang harus memanggil teknisi",
    "p": [
      "Jika filter sudah bersih, mode sudah Cool, dan outdoor tidak terhalang tetapi AC tetap tidak dingin, keluar bunyi aneh, atau meneteskan air dari unit dalam, barulah panggil teknisi untuk cuci menyeluruh (steam).",
      "Perlu diingat: freon pada sistem AC yang sehat tidak habis sendiri seperti bensin. Kalau teknisi mengatakan freon kurang, minta mereka mencari dan memperbaiki titik kebocorannya lebih dulu — bukan sekadar isi ulang tiap beberapa bulan."
    ],
    "baca": [
      "/artikel/tagihan-listrik-membengkak",
      "Cara melacak penyebab tagihan listrik rumah tiba-tiba membengkak"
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
      intro={"AC yang tidak dingin sering bukan karena freon habis, melainkan filter penuh debu atau setelan suhu yang memaksa mesin bekerja tanpa henti."}
      cover={{ src: '/images/artikel/ac-kurang-dingin.webp', alt: "Unit pendingin udara terpasang di dinding ruangan" }}
      credit="Foto oleh Kskhh (CC BY-SA 4.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
