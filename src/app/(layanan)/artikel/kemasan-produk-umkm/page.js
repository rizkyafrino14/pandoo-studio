import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/kemasan-produk-umkm';
const title = "Produk Enak tapi Kemasannya Biasa Saja? Ini Cara Membuatnya Lebih Meyakinkan";
const description =
  "Cara memilih kemasan yang aman, menulis label yang informatif, menjaga biaya, dan menampilkan identitas usaha kecil.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Dua penjual menawarkan keripik dengan rasa yang sama enaknya. Yang satu memakai plastik tipis berikat karet, yang lain memakai kantong tertutup rapat dengan label bertuliskan nama dan tanggal. Banyak orang akan memilih yang kedua, terutama untuk oleh-oleh. Ini ilustrasi, tetapi Anda mungkin pernah mengalaminya sebagai pembeli.",
      "Kemasan adalah bagian dari produk. Ia melindungi isi, menyampaikan informasi, dan membantu orang mengingat siapa pembuatnya."
    ]
  },
  {
    "h": "Utamakan fungsi",
    "p": [
      "Sebelum memikirkan desain, pastikan isinya aman. Makanan renyah perlu kedap udara, makanan berkuah perlu wadah yang tidak bocor, dan barang mudah pecah perlu bantalan.",
      "Coba kemasan itu seperti keadaan sebenarnya: dibawa di motor, diletakkan miring, dan disimpan beberapa jam. Masalah yang ditemukan saat uji coba jauh lebih murah daripada keluhan pelanggan."
    ]
  },
  {
    "h": "Tulis informasi yang dibutuhkan",
    "p": [
      "Label sebaiknya memuat nama produk, nama usaha, isi atau berat bersih, bahan utama, tanggal produksi atau batas baik dikonsumsi, cara menyimpan, dan kontak pemesanan.",
      "Sebutkan bahan yang sering memicu alergi seperti kacang, susu, atau udang. Jangan mencantumkan izin atau logo sertifikasi yang belum dimiliki. Untuk mengetahui izin yang diperlukan produk Anda, tanyakan ke dinas terkait di daerah."
    ]
  },
  {
    "h": "Buat desain yang sederhana",
    "p": [
      "Pilih satu atau dua warna, satu jenis huruf yang mudah dibaca, dan nama usaha yang jelas. Desain yang terlalu ramai membuat informasi penting tenggelam.",
      "Gunakan tampilan yang sama di kemasan, kartu nama, media sosial, dan website. Keseragaman membuat usaha kecil terlihat terkelola dengan baik."
    ],
    "baca": [
      "/artikel/foto-produk-dengan-hp",
      "Cara foto produk dengan HP"
    ],
    "iklan": [
      "Kemasan membawa orang ke website Anda",
      "Cetak alamat website di label agar pembeli bisa memesan lagi. Pandoo Studio siap membuatkan websitenya."
    ]
  },
  {
    "h": "Jaga biayanya",
    "p": [
      "Masukkan biaya kemasan, stiker, dan tali ke dalam hitungan modal. Kemasan yang indah tidak ada artinya bila membuat keuntungan habis.",
      "Membeli dalam jumlah banyak biasanya lebih hemat, tetapi mulailah dari jumlah kecil sampai yakin ukurannya pas. Stiker bisa menjadi jalan tengah sebelum mencetak kemasan khusus."
    ],
    "baca": [
      "/artikel/promo-tanpa-bikin-rugi",
      "Cara membuat promo yang tidak bikin rugi"
    ]
  },
  {
    "h": "Sesuaikan dengan cara produk dibeli",
    "p": [
      "Kemasan untuk dimakan di tempat tentu berbeda dengan kemasan untuk dikirim ke luar kota. Pikirkan bagaimana produk berpindah tangan: dibawa pulang berjalan kaki, diantar ojek, atau dikirim lewat jasa paket selama beberapa hari.",
      "Untuk hadiah dan oleh-oleh, pembeli biasanya lebih memperhatikan tampilan. Untuk konsumsi harian, mereka lebih mementingkan harga dan kemudahan dibuka. Satu produk boleh saja punya dua pilihan kemasan dengan harga yang berbeda."
    ]
  },
  {
    "h": "Pikirkan sampahnya juga",
    "p": [
      "Lapisan yang berlebihan menambah biaya dan berakhir sebagai sampah. Sebagian pembeli mulai memperhatikan hal itu. Gunakan bahan secukupnya, dan pilih yang bisa dipakai ulang bila harganya masih masuk akal.",
      "Hindari menulis klaim ramah lingkungan yang tidak bisa dijelaskan. Lebih baik jujur, misalnya menyebut bahwa kotaknya dari kertas dan bisa dipakai lagi."
    ]
  },
  {
    "h": "Minta pendapat pembeli",
    "p": [
      "Tanyakan kepada beberapa pelanggan apakah kemasannya mudah dibuka, bisa ditutup kembali, dan informasinya terbaca. Jawaban mereka sering menunjukkan hal yang terlewat oleh pembuatnya.",
      "Perbaiki sedikit demi sedikit. Kemasan tidak perlu sempurna sejak awal, yang penting aman, jujur, dan makin baik."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-14"
      intro={"Sebelum mencicipi atau memakai, pembeli menilai dari bungkusnya. Kemasan yang baik tidak harus mahal."}
      cover={{ src: '/images/artikel/kemasan.webp', alt: "Penjual memeriksa paket pesanan dengan ponsel" }}
      credit="Foto oleh Rifki Kurniawan di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
