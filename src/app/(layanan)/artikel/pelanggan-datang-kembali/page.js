import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pelanggan-datang-kembali';
const title = "Pembeli Datang Sekali lalu Hilang? Ini Cara Membuat Mereka Kembali Lagi";
const description =
  "Cara sederhana membuat pelanggan usaha kecil datang kembali tanpa diskon besar: konsistensi, mengingat, dan tindak lanjut.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Ada warung soto yang tidak pernah beriklan tetapi penuh setiap pagi. Kalau ditanya kenapa, pelanggannya jarang menjawab dengan istilah pemasaran. Jawabannya: rasanya selalu sama, bukanya pasti, dan ibunya hafal siapa yang tidak pakai seledri.",
      "Usaha kecil punya keunggulan yang sulit ditiru perusahaan besar, yaitu kedekatan. Sayangnya keunggulan itu sering tidak dirawat karena perhatian habis untuk mencari pembeli baru."
    ]
  },
  {
    "h": "Jadilah bisa ditebak",
    "p": [
      "Pelanggan kembali karena mereka tahu apa yang akan didapat. Porsi yang hari ini besar dan besok kecil, atau toko yang katanya buka jam delapan tetapi baru buka jam sepuluh, mengikis kepercayaan sedikit demi sedikit.",
      "Tulis standar untuk hal yang paling dirasakan pembeli: takaran, lama menunggu, dan jam buka. Kalau terpaksa tutup, umumkan sebelumnya di status WhatsApp dan di Google."
    ]
  },
  {
    "h": "Ingat hal kecil tentang mereka",
    "p": [
      "Menyapa dengan nama atau bertanya apakah pesanannya seperti biasa tidak memerlukan biaya. Untuk usaha jasa, catatan singkat sangat membantu: model potongan rambut terakhir, jenis oli yang dipakai, atau ukuran baju seragam yang pernah dipesan.",
      "Simpan seperlunya dan jaga baik-baik. Nomor dan data pelanggan diberikan kepada Anda untuk dilayani, sehingga tidak pantas diteruskan ke pihak lain tanpa izin."
    ],
    "example": "Kak Rina, motornya sudah dua bulan sejak ganti oli terakhir. Kalau mau dicek, Sabtu pagi kami longgar."
  },
  {
    "h": "Hadiah yang mudah dipahami",
    "p": [
      "Kartu cap masih bekerja dengan baik: beli sembilan kopi, yang kesepuluh gratis. Aturannya bisa dimengerti dalam lima detik dan pelanggan bisa melihat sendiri kemajuannya.",
      "Hitung dulu biayanya. Hadiah berupa produk dengan modal rendah biasanya lebih aman daripada potongan persentase untuk seluruh belanja."
    ],
    "iklan": [
      "Beri pelanggan alamat untuk kembali",
      "Website usaha menyimpan menu, jam buka, dan tombol pesan di satu tautan yang mudah mereka temukan lagi. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Tangani kecewa dengan cepat",
    "p": [
      "Pelanggan yang komplain sebenarnya sedang memberi Anda kesempatan kedua. Yang berbahaya adalah mereka yang kecewa lalu diam. Dengarkan sampai selesai, minta maaf untuk bagian yang memang salah, dan sebutkan apa yang akan Anda lakukan.",
      "Setelah diperbaiki, kabari mereka. Langkah terakhir itu sering dilewati, padahal di situlah orang merasa benar-benar diperhatikan."
    ],
    "baca": [
      "/artikel/menangani-komplain-pelanggan",
      "Cara menangani komplain pelanggan"
    ]
  },
  {
    "h": "Ukur dengan sederhana",
    "p": [
      "Tidak perlu aplikasi khusus untuk tahu apakah usaha Anda punya pelanggan setia. Selama dua minggu, tandai setiap transaksi dengan huruf B untuk pembeli baru dan L untuk pembeli lama.",
      "Kalau hampir semuanya B, periksa pengalaman setelah pembelian pertama. Kalau banyak L tetapi B sedikit, barulah waktunya menambah usaha untuk ditemukan orang baru."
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
      intro={"Iklan bisa mendatangkan orang satu kali. Yang membuat mereka datang untuk kesepuluh kalinya biasanya hal-hal yang jauh lebih murah."}
      cover={{ src: '/images/artikel/pelanggan-kembali.webp', alt: "Pelayan menyajikan kopi dan kue di konter" }}
      credit="Foto oleh Haberdoedas di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
