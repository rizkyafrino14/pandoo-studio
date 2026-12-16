import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/menulis-deskripsi-produk';
const title = "Produk Bagus tapi Jarang Ditanyakan? Coba Perbaiki Cara Menulis Deskripsinya";
const description =
  "Cara menulis deskripsi produk yang membantu pembeli memutuskan: detail konkret, ukuran, cara pakai, dan klaim yang jujur.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Di toko fisik, pembeli bisa memegang kain, mencium aroma kopi, atau bertanya apakah kuenya terlalu manis. Di layar, semua pekerjaan itu jatuh kepada foto dan beberapa baris tulisan.",
      "Kabar baiknya, menulis deskripsi yang baik tidak memerlukan bakat mengarang. Yang diperlukan adalah mendengar pertanyaan pembeli dan menjawabnya sebelum ditanyakan."
    ]
  },
  {
    "h": "Kumpulkan pertanyaan dari chat",
    "p": [
      "Buka percakapan dengan dua puluh pembeli terakhir dan catat apa yang mereka tanyakan. Biasanya polanya cepat terlihat: ukurannya berapa, tahan berapa hari, bisa kirim ke luar kota, warnanya sama dengan foto atau tidak.",
      "Daftar itu adalah kerangka deskripsi Anda. Setiap pertanyaan yang terjawab di halaman produk adalah satu alasan lebih sedikit bagi orang untuk menunda membeli."
    ]
  },
  {
    "h": "Ganti kata sifat dengan fakta",
    "p": [
      "“Besar” berarti berbeda bagi setiap orang, sedangkan “diameter 22 cm, cukup untuk 10 potong” tidak. “Awet” sulit dipercaya, sedangkan “tahan 5 hari di kulkas” bisa dipakai untuk merencanakan acara.",
      "Sebutkan bahan, ukuran, berat, isi paket, dan lama pengerjaan. Kalau ada kekurangan yang penting diketahui, tulis juga. Pembeli yang tahu sejak awal jauh lebih jarang meminta uang kembali."
    ],
    "example": "Sebelum: Keripik pisang enak dan renyah. Sesudah: Keripik pisang kepok, diiris tipis, manis ringan dari gula aren. 250 gram, tahan 6 minggu dalam kemasan tertutup."
  },
  {
    "h": "Gambarkan saat produk itu dipakai",
    "p": [
      "Setelah fakta, beri satu kalimat tentang momennya. Tas kanvas yang muat laptop 14 inci dan bekal makan siang. Sambal yang tidak tumpah kalau masuk koper. Orang membeli lebih mudah ketika bisa membayangkan produk itu dalam harinya.",
      "Cukup satu atau dua kalimat. Cerita yang terlalu panjang mendorong informasi penting ke bawah layar."
    ],
    "iklan": [
      "Deskripsi bagus layak punya tempat yang bagus",
      "Pandoo Studio membuat website usaha dengan katalog yang enak dibaca di ponsel dan tombol pesan ke WhatsApp."
    ]
  },
  {
    "h": "Hati-hati dengan klaim",
    "p": [
      "Kalimat seperti “menyembuhkan”, “memutihkan dalam tiga hari”, atau “nomor satu di Indonesia” dapat menyesatkan dan menimbulkan masalah hukum, terutama untuk makanan, obat tradisional, dan kosmetik. Tulis hanya yang bisa Anda buktikan.",
      "Nomor izin edar, sertifikat halal, atau penghargaan dicantumkan hanya bila memang ada. Jangan pula menyalin deskripsi dan foto milik toko lain."
    ],
    "baca": [
      "/artikel/foto-produk-dengan-hp",
      "Cara memotret produk dengan HP"
    ]
  },
  {
    "h": "Uji dengan orang yang belum tahu",
    "p": [
      "Kirim deskripsi baru kepada teman yang belum pernah membeli dari Anda, lalu minta mereka menjelaskan kembali apa produknya, untuk siapa, dan bagaimana memesannya. Bila ada yang tidak terjawab, di situlah kalimatnya perlu diperbaiki.",
      "Mulai dari tiga produk terlaris minggu ini. Sisanya bisa menyusul, satu produk setiap kali Anda punya sepuluh menit yang tenang."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-16"
      intro={"“Produk berkualitas, harga bersahabat, buruan order.” Ribuan toko menulis kalimat yang sama, dan pembeli sudah berhenti membacanya."}
      cover={{ src: '/images/artikel/deskripsi-produk.webp', alt: "Tangan mengetik di laptop di atas meja" }}
      credit="Foto oleh Marielle Ursua di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
