import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/jualan-live-untuk-pemula';
const title = "Malu Jualan Live dan Penontonnya Cuma Tiga Orang? Mulai dari Sini";
const description =
  "Panduan jualan live untuk pemula: persiapan sederhana, susunan acara, jadwal tetap, dan cara melayani pesanan yang masuk.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Hampir semua penjual live yang sekarang ramai pernah melewati malam-malam seperti itu. Berbicara sendirian ke layar memang canggung, dan rasa canggung itu baru hilang setelah diulang.",
      "Kabar baiknya, yang dibutuhkan untuk mulai jauh lebih sedikit daripada yang terlihat di akun besar."
    ]
  },
  {
    "h": "Alat yang cukup",
    "p": [
      "Ponsel yang bisa merekam dengan jelas, penyangga, cahaya dari depan, dan sambungan internet yang stabil. Lampu cincin membantu, tetapi jendela di siang hari juga bekerja.",
      "Suara lebih penting daripada gambar. Matikan kipas yang berisik, pilih ruangan dengan sedikit gema, dan cek rekaman satu menit sebelum mulai."
    ]
  },
  {
    "h": "Siapkan susunan acara",
    "p": [
      "Jangan mengandalkan spontanitas. Tulis lima produk yang akan dibahas, lalu untuk masing-masing siapkan tiga hal: untuk siapa, berapa harganya, dan satu demonstrasi.",
      "Ulangi putaran itu setiap lima belas menit, karena penonton datang dan pergi. Orang yang baru masuk tidak mendengar apa yang Anda katakan tadi."
    ],
    "example": "Halo yang baru masuk, ini sambal bawang 150 gram, Rp 18.000. Saya buka ya, biar kelihatan minyaknya. Cocok buat anak kos yang makannya telur terus."
  },
  {
    "h": "Jadwal lebih penting daripada durasi",
    "p": [
      "Satu jam setiap Selasa dan Jumat malam selama dua bulan lebih berguna daripada lima jam sekali lalu menghilang. Penonton perlu tahu kapan bisa menemukan Anda.",
      "Umumkan jadwalnya di status WhatsApp dan profil. Potong bagian terbaik dari live menjadi video pendek setelahnya."
    ],
    "iklan": [
      "Penonton yang tertarik perlu tempat mampir",
      "Setelah live selesai, katalog di website tetap buka dan menerima pertanyaan. Pandoo Studio bisa membuatkannya untuk produk Anda."
    ]
  },
  {
    "h": "Siap ketika pesanan masuk",
    "p": [
      "Live yang berhasil bisa mendatangkan dua puluh pesanan dalam sepuluh menit. Pastikan stok yang disebut memang ada, dan ada cara mencatat siapa memesan apa.",
      "Jangan menjanjikan khasiat atau hasil yang tidak bisa dibuktikan hanya karena sedang bersemangat. Ucapan di live bisa direkam dan menjadi dasar komplain."
    ]
  },
  {
    "h": "Ukur dengan jujur",
    "p": [
      "Setelah delapan kali live, lihat tiga angka: berapa lama orang menonton, produk mana yang paling banyak ditanya, dan berapa yang benar-benar membayar.",
      "Kalau penonton sedikit tetapi yang membeli ada, teruskan. Kalau ramai tetapi tak ada yang membeli, periksa harga, ongkos kirim, atau cara memesannya."
    ],
    "baca": [
      "/artikel/menulis-deskripsi-produk",
      "Cara menulis deskripsi produk"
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
      intro={"Kamera sudah menyala, angka penonton menunjukkan tiga, dan salah satunya adalah kakak Anda sendiri."}
      cover={{ src: '/images/artikel/jualan-live.webp', alt: "Lampu cincin untuk siaran di atas meja" }}
      credit="Foto oleh Maria di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
