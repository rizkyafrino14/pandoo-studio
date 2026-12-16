import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/wifi-rumah-lemot';
const title = "WiFi Rumah Lemot Padahal Paketnya Mahal? Periksa Enam Hal Ini";
const description =
  "Cara mencari penyebab WiFi lambat di rumah: posisi router, jumlah perangkat, pita frekuensi, kata sandi, dan bukti untuk melapor.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Internet lambat tidak selalu salah penyedianya. Ada beberapa penyebab di dalam rumah yang bisa diperiksa sendiri sebelum menelepon layanan pelanggan atau menaikkan paket."
    ]
  },
  {
    "h": "Bedakan internetnya atau WiFi-nya",
    "p": [
      "Berdiri di dekat router dan jalankan tes kecepatan, lalu ulangi di kamar. Kalau dekat router kencang dan di kamar lambat, masalahnya jangkauan. Kalau dua-duanya lambat, masalahnya lebih mungkin di sambungan atau paket."
    ],
    "example": "Paket 50 Mbps. Di samping router: 47 Mbps. Di kamar belakang: 6 Mbps. Yang perlu dibenahi posisi router, bukan paketnya."
  },
  {
    "h": "Pindahkan router",
    "p": [
      "Router yang disembunyikan di dalam lemari atau di balik televisi kehilangan banyak jangkauan. Letakkan di tempat terbuka, agak tinggi, dan sedekat mungkin ke tengah rumah. Tembok beton, cermin, dan akuarium termasuk penghalang yang berat.",
      "Kalau routernya punya dua pita, 5 GHz biasanya lebih cepat dari dekat dan 2,4 GHz lebih jauh jangkauannya."
    ]
  },
  {
    "h": "Lihat siapa yang ikut memakai",
    "p": [
      "Buka daftar perangkat yang tersambung di aplikasi atau halaman pengaturan router. Kalau ada yang tidak dikenali, ganti kata sandi WiFi.",
      "Perhatikan juga pencadangan foto, pembaruan game, dan kamera yang mengunggah terus-menerus. Satu perangkat bisa menghabiskan jalur untuk seisi rumah."
    ],
    "iklan": [
      "Internet cepat, website Anda bagaimana?",
      "Halaman yang berat tetap terasa lambat bagi pelanggan. Pandoo Studio membuat website usaha yang ringan dibuka dari ponsel."
    ]
  },
  {
    "h": "Kumpulkan bukti, baru melapor",
    "p": [
      "Mulai ulang router, periksa kabel yang tertekuk atau longgar. Bila masih lambat, catat hasil tes kecepatan pada pagi dan malam selama beberapa hari.",
      "Laporan dengan angka dan jam jauh lebih cepat ditangani daripada kalimat “internet saya lemot”. Untuk usaha yang bergantung pada internet, siapkan paket data ponsel sebagai cadangan."
    ],
    "baca": [
      "/artikel/website-lambat-saat-ramai",
      "Kenapa website lambat saat ramai"
    ]
  },
  {
    "h": "Kapan perlu alat tambahan",
    "p": [
      "Untuk rumah bertingkat atau memanjang, satu router memang bisa tidak cukup. Sebelum membeli penguat sinyal murah, tanyakan kepada penyedia apakah router Anda mendukung titik akses tambahan atau sistem mesh.",
      "Kalau hanya satu perangkat yang butuh stabil, misalnya laptop untuk bekerja atau komputer kasir, kabel LAN sering menjadi jawaban yang paling murah dan paling membosankan."
    ]
  },
  {
    "h": "Amankan sekalian",
    "p": [
      "Selagi membuka pengaturan router, ganti kata sandi bawaan untuk masuk ke halaman admin. Itu berbeda dengan kata sandi WiFi, dan banyak orang tidak pernah mengubahnya.",
      "Kalau Anda punya usaha dan memberi WiFi kepada pembeli, pakai jaringan tamu yang terpisah. Mesin kasir, kamera, dan laptop berisi data pelanggan sebaiknya tidak berada di jaringan yang sama dengan ponsel pengunjung."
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
      intro={"Di iklan, videonya jalan tanpa jeda. Di kamar Anda, lingkaran itu sudah berputar empat puluh detik."}
      cover={{ src: '/images/artikel/wifi-lemot.webp', alt: "Router putih di atas meja putih" }}
      credit="Foto oleh Compare Fibre di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
