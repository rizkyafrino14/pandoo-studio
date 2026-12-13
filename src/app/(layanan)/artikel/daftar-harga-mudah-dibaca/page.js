import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/daftar-harga-mudah-dibaca';
const title = "Cara Membuat Daftar Harga yang Mudah Dibaca, Pelanggan Tak Perlu Bertanya Berulang";
const description =
  "Cara mengelompokkan produk, menulis nama dan harga, menonjolkan pilihan utama, serta memperbarui daftar harga.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "Mengapa daftar harga sering membingungkan",
    "p": [
      "Masalahnya jarang pada harganya. Yang lebih sering terjadi, semua produk ditumpuk dalam satu daftar panjang, namanya hanya dimengerti penjual, dan keterangan tambahan diletakkan di tempat yang terpisah.",
      "Akibatnya pembeli harus menebak atau bertanya. Sebagian memilih tidak jadi karena malas bertanya."
    ]
  },
  {
    "h": "Kelompokkan sesuai cara orang memilih",
    "p": [
      "Pisahkan berdasarkan hal yang dipikirkan pembeli, misalnya makanan dan minuman, paket harian dan paket acara, atau potong rambut dan perawatan. Jangan mengelompokkan berdasarkan urutan Anda menambahkan produk.",
      "Satu kelompok sebaiknya tidak terlalu panjang. Kalau isinya sudah belasan, pecah lagi menjadi kelompok yang lebih kecil."
    ]
  },
  {
    "h": "Tulis nama yang bisa dipahami",
    "p": [
      "Nama unik boleh dipakai agar mudah diingat, asalkan disertai keterangan singkat tentang isinya. Pembeli baru tidak tahu apa isi \"Paket Juara\"."
    ],
    "example": "Paket Juara: nasi, ayam bakar, tahu, tempe, sambal, dan es teh."
  },
  {
    "h": "Harga harus jelas dan konsisten",
    "list": [
      "Pakai satu format penulisan, misalnya Rp 15.000, di seluruh daftar",
      "Sebutkan satuannya: per porsi, per kilo, per meter, atau per jam",
      "Jika harga tergantung ukuran atau bahan, tulis \"mulai dari\" dan jelaskan penentunya",
      "Cantumkan biaya tambahan seperti ongkos kirim, biaya desain, atau biaya pengerjaan kilat",
      "Sebutkan minimal pemesanan bila ada"
    ],
    "baca": [
      "/artikel/harga-9900",
      "Kenapa harga 9.900 terasa lebih murah"
    ]
  },
  {
    "h": "Tunjukkan pilihan andalan",
    "p": [
      "Beri tanda pada dua atau tiga pilihan yang paling sering dibeli. Tanda itu membantu orang yang bingung memilih, terutama pembeli baru.",
      "Jangan memberi tanda pada terlalu banyak produk. Kalau semuanya disebut andalan, tidak ada yang menonjol."
    ]
  },
  {
    "h": "Perhatikan tampilannya",
    "list": [
      "Gunakan huruf yang cukup besar agar terbaca di layar HP",
      "Ratakan harga di satu sisi supaya mudah dibandingkan",
      "Beri jarak antarkelompok",
      "Batasi warna dan hiasan agar tulisan tetap menonjol",
      "Pasang foto hanya kalau fotonya jelas dan sesuai dengan produk yang dijual"
    ],
    "baca": [
      "/artikel/foto-produk-dengan-hp",
      "Cara foto produk dengan HP agar terlihat menarik"
    ]
  },
  {
    "h": "Perbarui di semua tempat sekaligus",
    "p": [
      "Daftar harga lama menimbulkan salah paham dan terasa seperti janji yang diingkari. Beri keterangan \"berlaku sejak\" beserta tanggalnya.",
      "Saat harga berubah, ganti di semua tempat pada hari yang sama: kertas di meja, gambar di WhatsApp, unggahan yang disematkan, dan website."
    ]
  },
  {
    "h": "Pertanyaan yang sering diajukan",
    "qa": [
      [
        "Apakah harga sebaiknya disembunyikan agar orang bertanya?",
        "Umumnya tidak. Harga yang jelas menyaring calon pembeli dan menghemat waktu kedua pihak. Untuk jasa yang harganya bervariasi, tulis kisaran atau harga mulai."
      ],
      [
        "Bagaimana kalau harga bahan sering naik turun?",
        "Tulis harga dasar, beri keterangan bahwa harga dapat berubah, lalu konfirmasi totalnya sebelum pesanan dikerjakan."
      ],
      [
        "Lebih baik gambar atau teks?",
        "Gambar mudah dibagikan, sedangkan teks di website mudah diperbarui dan bisa dibaca mesin pencari. Keduanya bisa dipakai bersama."
      ]
    ]
  },
  {
    "h": "Kesimpulan",
    "p": [
      "Daftar harga yang baik menjawab tiga hal sekaligus: apa isinya, berapa harganya, dan apa syaratnya. Coba minta seseorang yang belum pernah membeli untuk membacanya. Kalau ia masih bertanya, di situlah bagian yang perlu diperbaiki."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-13"
      intro={"Daftar harga yang berantakan membuat pembeli ragu dan pemilik usaha lelah menjawab pertanyaan yang sama. Berikut cara menyusunnya agar terbaca sekali lihat."}
      cover={{ src: '/images/artikel/daftar-harga.webp', alt: "Ruang kafe dengan deretan meja dan kursi" }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
