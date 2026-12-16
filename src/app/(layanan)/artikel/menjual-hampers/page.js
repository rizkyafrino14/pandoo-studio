import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/menjual-hampers';
const title = "Musim Hampers Datang: Cara Menyusun Paket Hadiah yang Laku dan Masih Untung";
const description =
  "Cara UMKM menjual hampers: menyusun tiga pilihan paket, menghitung biaya tersembunyi, batas pesanan, dan pengiriman.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Natal, tahun baru, Imlek, lalu Ramadan dan Lebaran membuat beberapa bulan ke depan padat dengan alasan memberi hadiah. Bagi usaha makanan, kerajinan, dan perawatan diri, hampers adalah cara menaikkan nilai pesanan tanpa membuat produk baru.",
      "Yang perlu dijaga adalah hitungannya, karena paket cantik punya banyak biaya kecil."
    ]
  },
  {
    "h": "Tawarkan tiga pilihan saja",
    "p": [
      "Satu paket hemat, satu paket tengah, satu paket besar. Beri nama yang mudah diucapkan dan foto masing-masing. Terlalu banyak pilihan membuat pembeli bertanya panjang dan Anda belanja terlalu banyak jenis bahan.",
      "Permintaan susun sendiri boleh diterima untuk pesanan kantor dalam jumlah besar, dengan tenggat yang lebih awal."
    ]
  },
  {
    "h": "Hitung sampai ke pita",
    "p": [
      "Kotak, alas, pita, kartu, stiker, bubble wrap, lakban, dan waktu merangkai semuanya masuk modal. Tambahkan cadangan untuk yang pecah atau penyok.",
      "Rangkai satu paket contoh dengan penghitung waktu. Kalau butuh lima belas menit, lima puluh paket berarti lebih dari dua belas jam kerja."
    ],
    "example": "Isi Rp 68.000 + kotak Rp 12.000 + pita dan kartu Rp 6.000 + tenaga Rp 9.000 = modal Rp 95.000. Harga jual Rp 135.000."
  },
  {
    "h": "Tutup pesanan sebelum kewalahan",
    "p": [
      "Tentukan kapasitas dan tanggal terakhir terima pesanan, lalu umumkan. Minta uang muka atau pembayaran penuh untuk paket yang memakai nama atau kartu khusus.",
      "Menulis “slot tersisa 12” hanya bila memang benar. Kelangkaan yang dibuat-buat merusak kepercayaan."
    ],
    "iklan": [
      "Katalog hampers yang bisa dikirim satu tautan",
      "Pandoo Studio bisa membuatkan halaman berisi foto paket, harga, dan tombol pesan ke WhatsApp untuk musim hadiah Anda."
    ]
  },
  {
    "h": "Pikirkan perjalanannya",
    "p": [
      "Kirim satu paket ke alamat teman sebelum mulai berjualan, lalu minta foto saat tiba. Anda akan tahu apakah toples bergeser, pita gepeng, atau kue remuk.",
      "Cantumkan masa simpan dan cara menyimpan. Untuk makanan basah, batasi pengiriman pada jarak yang aman."
    ]
  },
  {
    "h": "Simpan daftar pemberinya",
    "p": [
      "Orang yang mengirim hampers tahun ini sangat mungkin mengirim lagi tahun depan. Catat pesanan mereka dan, dengan izin mereka, kabari ketika musim berikutnya dibuka.",
      "Satu daftar pelanggan kantor yang dirawat baik bisa membuat musim hampers berikutnya terisi sebelum Anda beriklan."
    ],
    "baca": [
      "/artikel/menentukan-harga-jual",
      "Cara menentukan harga jual"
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
      intro={"Toples kuenya sama dengan bulan lalu. Ditambah pita, kartu ucapan, dan kotak yang cantik, orang rela membayar dua kali lipat."}
      cover={{ src: '/images/artikel/hampers.webp', alt: "Keranjang hadiah berisi aneka barang" }}
      credit="Foto oleh Freddie Collins di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
