import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/nyamuk-dbd-musim-hujan';
const title = "Musim Hujan, Musim DBD: Yang Perlu Diperiksa di Rumah dan Tanda untuk ke Dokter";
const description =
  "Cara mencegah demam berdarah di rumah dengan 3M Plus, serta tanda bahaya DBD yang membuat pasien harus segera dibawa ke rumah sakit.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Nyamuk Aedes aegypti yang membawa virus dengue senang bertelur di genangan air di sekitar rumah dan aktif menggigit pada pagi sampai sore hari. Di musim hujan, tempat bertelurnya bertambah di mana-mana.",
      "Pencegahannya murah. Yang sulit hanya melakukannya setiap minggu."
    ]
  },
  {
    "h": "Keliling rumah sepuluh menit",
    "p": [
      "Kuras dan sikat bak mandi serta penampung air, tutup rapat drum dan ember, dan singkirkan atau daur ulang barang yang bisa menampung hujan. Itulah dasar dari 3M.",
      "Jangan lupa tempat yang tersembunyi: tatakan pot, belakang kulkas, talang mampet, tempat minum burung, dan ban bekas."
    ],
    "example": "Jadikan Minggu pagi jadwalnya: bak mandi, ember, tatakan pot, talang. Selesai sebelum kopi dingin."
  },
  {
    "h": "Bagian plus-nya",
    "p": [
      "Pakai losion antinyamuk sesuai petunjuk, pasang kasa pada jendela, gunakan kelambu untuk bayi, dan kurangi pakaian yang digantung bertumpuk di kamar.",
      "Fogging membunuh nyamuk dewasa untuk sementara, tetapi jentiknya tetap ada. Ia tidak menggantikan kerja menguras."
    ]
  },
  {
    "h": "Kalau ada yang demam",
    "p": [
      "Demam tinggi mendadak disertai sakit kepala, nyeri otot, atau bintik merah perlu diperiksakan. Beri minum yang cukup dan bawa ke dokter atau Puskesmas.",
      "Jangan memberi ibuprofen atau aspirin bila dicurigai DBD karena dapat memperberat perdarahan. Untuk obat penurun demam, ikuti anjuran dokter atau apoteker."
    ],
    "iklan": [
      "Klinik atau apotek Anda mudah ditemukan?",
      "Di musim sakit, orang mencari jam buka dan lokasi dari ponsel. Pandoo Studio membuat website yang menampilkan keduanya dengan jelas."
    ]
  },
  {
    "h": "Tanda bahaya",
    "p": [
      "Segera ke IGD bila ada nyeri perut hebat, muntah terus-menerus, perdarahan gusi atau hidung, muntah atau buang air besar berdarah, sangat lemas atau gelisah, tangan dan kaki dingin, atau jarang kencing.",
      "Waspadai saat demam turun sekitar hari ketiga sampai ketujuh. Itu bisa menjadi awal fase kritis, sehingga turunnya demam belum tentu berarti sembuh."
    ]
  },
  {
    "h": "Ajak tetangga",
    "p": [
      "Rumah yang bersih tetap bisa kemasukan nyamuk dari selokan atau halaman kosong di sebelah. Usulkan kerja bakti singkat lewat grup RT.",
      "Kalau ada warga yang terkena DBD, kabari RT dan Puskesmas supaya lingkungan bisa diperiksa sebelum ada kasus berikutnya."
    ],
    "baca": [
      "/artikel/tikus-di-rumah",
      "Cara mengatasi tikus di rumah"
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
      intro={"Sumbernya bisa sekecil air di tatakan pot bunga yang tidak pernah Anda perhatikan."}
      cover={{ src: '/images/artikel/nyamuk-dbd.webp', alt: "Seekor nyamuk di atas permukaan putih" }}
      credit="Foto oleh Rapha Wilde di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
