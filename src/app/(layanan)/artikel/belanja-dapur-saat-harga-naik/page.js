import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/belanja-dapur-saat-harga-naik';
const title = "Harga Cabai dan Telur Naik Lagi: Cara Menjaga Belanja Dapur Tetap Masuk Akal";
const description =
  "Cara menghemat belanja dapur saat harga bahan naik: menu mingguan, bahan pengganti, penyimpanan, dan belanja dengan daftar.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Menjelang Natal dan tahun baru, harga beberapa bahan pokok hampir selalu bergerak naik. Hujan yang mengganggu panen dan pengiriman menambah tekanannya.",
      "Harga pasar ada di luar kendali kita. Cara belanja dan cara memasak masih bisa diatur."
    ]
  },
  {
    "h": "Susun menu dulu, baru belanja",
    "p": [
      "Tulis tujuh hari makan secara kasar, periksa apa yang sudah ada di kulkas, lalu buat daftar. Orang yang belanja dengan daftar lebih jarang pulang membawa barang yang tidak diperlukan.",
      "Rancang bahan yang bisa dipakai dua kali. Ayam rebus hari Senin, kaldunya menjadi sup hari Selasa."
    ],
    "example": "Senin ayam rebus, Selasa sup dari kaldunya, Rabu tempe orek, Kamis tumis kangkung dan telur, Jumat ikan goreng."
  },
  {
    "h": "Kenali bahan pengganti",
    "p": [
      "Kalau telur sedang mahal, tahu dan tempe tetap memberi protein. Kalau ikan tertentu naik, tanyakan kepada penjual ikan apa yang sedang banyak hari itu.",
      "Sayuran yang sedang musim hampir selalu lebih murah dan lebih segar. Penjual langganan biasanya tahu lebih dulu."
    ]
  },
  {
    "h": "Simpan supaya tidak terbuang",
    "p": [
      "Makanan yang dibuang adalah kenaikan harga yang kita buat sendiri. Cabai bisa dibekukan atau diolah menjadi sambal dasar, daun bawang dipotong lalu disimpan beku, nasi sisa segera masuk kulkas.",
      "Susun kulkas dengan yang lama di depan. Sebelum belanja berikutnya, masak satu kali dari apa yang tersisa."
    ]
  },
  {
    "h": "Kalau Anda berjualan makanan",
    "p": [
      "Kenaikan bahan langsung memakan laba. Hitung ulang modal per porsi untuk tiga menu terlaris, lalu putuskan apakah perlu mengubah porsi, komposisi, atau harga.",
      "Kalau harga naik, sampaikan terus terang. Pelanggan juga belanja ke pasar, mereka tahu."
    ],
    "iklan": [
      "Menu berubah, daftar harga ikut berubah",
      "Halaman menu digital lebih mudah diperbarui daripada mencetak ulang spanduk. Pandoo Studio bisa menyiapkannya untuk warung Anda."
    ],
    "baca": [
      "/artikel/daftar-harga-mudah-dibaca",
      "Cara membuat daftar harga yang mudah dibaca"
    ]
  },
  {
    "h": "Hati-hati dengan beli banyak sekaligus",
    "p": [
      "Mendengar harga akan naik, wajar bila ingin menimbun. Untuk beras atau sabun mungkin masuk akal. Untuk cabai, sayur, dan ikan, separuhnya bisa busuk sebelum terpakai.",
      "Paket besar hanya lebih murah kalau habis. Hitung berdasarkan pemakaian rumah Anda, dan bandingkan harga per kilogram atau per liter, bukan harga per bungkus."
    ]
  },
  {
    "h": "Libatkan seisi rumah",
    "p": [
      "Menu yang hemat akan gagal kalau tidak ada yang mau memakannya. Tanyakan masakan murah apa yang disukai anak atau orang tua, lalu jadikan itu andalan minggu-minggu mahal.",
      "Catat juga total belanja setiap minggu di satu kertas yang ditempel di kulkas. Angka yang terlihat membuat percakapan tentang jajan dan pesan antar menjadi lebih mudah."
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
      intro={"Uang belanjanya sama seperti bulan lalu. Isi kantong kreseknya yang berkurang."}
      cover={{ src: '/images/artikel/harga-dapur.webp', alt: "Cabai merah dan hijau dipajang di pasar" }}
      credit="Foto oleh Jonathan Borba di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
