import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/terima-pesanan-lewat-whatsapp';
const title = "Pesanan WhatsApp Sering Terlewat? Begini Cara Mengaturnya untuk Usaha Kecil";
const description =
  "Format pesanan, konfirmasi, pencatatan, dan fitur WhatsApp Business yang membantu usaha kecil.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "Awal mula pesanan tercecer",
    "p": [
      "Saat pesanan masih sedikit, semuanya bisa diingat. Begitu ramai, detail datang sepotong-sepotong: jumlah dikirim pagi, alamat menyusul siang, perubahan menu muncul malam hari di antara pesan lain.",
      "Di titik itu yang dibutuhkan bukan ingatan yang lebih kuat, melainkan alur yang sama untuk setiap pesanan: tanya, rangkum, catat, lalu kerjakan."
    ]
  },
  {
    "h": "Sediakan format pesanan",
    "p": [
      "Minta pembeli mengisi format yang sama. Anda tidak perlu bertanya satu per satu, dan tidak ada data yang tertinggal."
    ],
    "example": "Nama: … | Pesanan dan jumlah: … | Tanggal dan jam: … | Alamat: … | Cara bayar: …"
  },
  {
    "h": "Ulangi sebelum dikerjakan",
    "p": [
      "Rangkum pesanan beserta totalnya, lalu tunggu jawaban setuju. Langkah singkat ini mencegah banyak salah paham, terutama soal jumlah, tanggal, dan alamat."
    ],
    "example": "Baik Kak, 25 kotak nasi ayam, diantar Sabtu pukul 11.00 ke alamat tersebut, total Rp 625.000. Sudah sesuai?"
  },
  {
    "h": "Catat di satu tempat",
    "p": [
      "Pindahkan pesanan yang sudah disetujui ke satu buku atau satu lembar digital, diurutkan menurut tanggal antar. Chat dipakai untuk berbicara, catatan dipakai untuk bekerja.",
      "Cukup tulis nama, pesanan, tanggal, alamat, total, uang muka, dan status. Setiap pagi, lihat daftar hari ini dan besok sebelum belanja bahan."
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan usaha kecil dengan sederhana"
    ]
  },
  {
    "h": "Manfaatkan WhatsApp Business",
    "p": [
      "Aplikasi WhatsApp Business bisa diunduh gratis dan menyediakan beberapa alat yang berguna:"
    ],
    "list": [
      "Balasan cepat untuk jawaban yang sering diketik",
      "Katalog produk beserta harga",
      "Label untuk menandai pesanan baru, sudah dibayar, dan selesai",
      "Pesan otomatis di luar jam buka",
      "Profil usaha berisi alamat, jam buka, dan tautan"
    ]
  },
  {
    "h": "Tetapkan batas yang jelas",
    "p": [
      "Umumkan jam terima pesanan, minimal pemesanan, batas waktu memesan, wilayah antar, dan ketentuan uang muka. Aturan yang diketahui sejak awal lebih mudah diterima daripada yang disebutkan belakangan.",
      "Untuk pesanan besar, uang muka melindungi modal Anda bila pemesan tiba-tiba membatalkan."
    ]
  },
  {
    "h": "Waspadai bukti bayar",
    "p": [
      "Jangan menganggap pesanan lunas hanya karena pembeli mengirim foto bukti transfer. Pastikan dananya tercatat di rekening atau dompet digital Anda."
    ],
    "baca": [
      "/artikel/mengenali-bukti-transfer-palsu",
      "Cara mengenali bukti transfer palsu"
    ]
  },
  {
    "h": "Pertanyaan yang sering diajukan",
    "qa": [
      [
        "Bolehkah membalas pesanan keesokan harinya?",
        "Boleh bila jam layanan sudah diumumkan. Pasang pesan otomatis agar pembeli tahu kapan akan dibalas."
      ],
      [
        "Perlukah nomor khusus untuk usaha?",
        "Sebaiknya ya. Pesanan tidak bercampur dengan urusan pribadi, dan nomornya bisa diserahkan kepada karyawan bila usaha berkembang."
      ],
      [
        "Apa yang dilakukan kalau pembeli mengubah pesanan?",
        "Kirim ulang rangkuman terbaru beserta total barunya, minta persetujuan lagi, lalu perbarui catatan."
      ]
    ]
  },
  {
    "h": "Kesimpulan",
    "p": [
      "Alur yang sederhana tetapi dijalankan terus lebih berguna daripada aplikasi canggih yang jarang dibuka. Mulai dari format pesanan dan satu buku catatan, lalu tambahkan alat lain bila memang dibutuhkan."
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
      intro={"Pesanan lewat chat memang praktis, tetapi mudah tertimbun percakapan lain. Sekali terlewat, pelanggan bisa kecewa dan tidak kembali."}
      cover={{ src: '/images/artikel/pesanan-whatsapp.webp', alt: "Seporsi nasi dengan lauk di atas piring" }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
