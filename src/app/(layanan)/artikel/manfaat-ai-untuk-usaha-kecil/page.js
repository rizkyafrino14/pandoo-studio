import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/manfaat-ai-untuk-usaha-kecil';
const title = "AI Bukan Cuma untuk Perusahaan Besar, Ini 6 Cara UMKM Bisa Memanfaatkannya";
const description =
  "Enam cara praktis memakai AI untuk usaha kecil beserta contoh perintah yang bisa langsung dicoba dan hal yang perlu diperiksa.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pagi belanja bahan, siang melayani pembeli, malam membalas pesan dan memikirkan promosi. Begitulah hari banyak pemilik usaha kecil. Hampir semua dikerjakan sendiri, sehingga urusan seperti menulis keterangan produk sering tertunda berhari-hari.",
      "Di sinilah AI bisa membantu. Bukan untuk mengambil alih usaha, melainkan menjadi semacam asisten yang menyiapkan draf tulisan. Pemilik usaha tetap yang paling tahu rasa masakannya, watak pelanggannya, dan kemampuan dapurnya."
    ]
  },
  {
    "h": "Mengapa usaha kecil bisa terbantu",
    "p": [
      "Perusahaan besar punya tim pemasaran, penulis, dan layanan pelanggan. Warung atau jasa rumahan jarang punya kemewahan itu. Layanan AI yang bisa dipakai dari ponsel, sering kali dengan versi gratis, memperkecil jarak tersebut.",
      "Manfaatnya paling terasa pada pekerjaan yang berulang dan berupa kata-kata. Untuk pekerjaan yang butuh tangan dan rasa, seperti memasak atau memotong rambut, AI tentu tidak bisa menggantikan."
    ]
  },
  {
    "h": "Menulis promosi tanpa bingung",
    "p": [
      "Banyak penjual tahu produknya bagus, tetapi buntu ketika harus menuliskannya. Coba ceritakan kepada AI apa yang dijual, kisaran harganya, siapa pembelinya, dan hal yang membuatnya berbeda. Dari situ ia bisa menyusun beberapa pilihan keterangan unggahan atau deskripsi katalog.",
      "Semakin rinci ceritanya, semakin sesuai hasilnya. Permintaan seperti \"buatkan promosi\" akan menghasilkan kalimat yang hambar. Bandingkan dengan contoh berikut."
    ],
    "example": "Buatkan tiga keterangan unggahan untuk warung ayam geprek. Harga mulai Rp 12.000, buka pukul 10.00–21.00, bisa diantar sekitar kampus. Bahasanya santai dan singkat."
  },
  {
    "h": "Membalas pelanggan dengan lebih rapi",
    "p": [
      "Pertanyaan pelanggan sering berulang: apakah masih buka, berapa ongkos kirim, bisa pesan untuk besok atau tidak. AI dapat membantu membuat draf jawaban yang sopan dan lengkap, lalu draf itu disimpan sebagai balasan cepat di WhatsApp Business.",
      "AI juga berguna ketika menghadapi keluhan. Saat emosi sedang naik, minta bantuan untuk menyusun jawaban yang tenang, mengakui masalah, dan menawarkan jalan keluar. Baca ulang sebelum dikirim agar tetap terasa tulus."
    ],
    "baca": [
      "/artikel/balas-chat-pelanggan",
      "Contoh balasan chat pelanggan"
    ]
  },
  {
    "h": "Merencanakan, bukan hanya menulis",
    "p": [
      "Selain urusan kata, AI bisa diajak berpikir. Misalnya menyusun daftar persiapan untuk pesanan seratus kotak, membuat jadwal unggahan selama sebulan, atau mengelompokkan daftar menu agar mudah dibaca.",
      "Untuk hitungan, tetap periksa sendiri. Masukkan angka yang benar, lalu cocokkan hasilnya dengan kalkulator. Kesalahan kecil dalam menghitung modal bisa membuat harga jual terlalu rendah."
    ],
    "iklan": [
      "Promosi sudah jalan, tinggal tempat yang rapi",
      "Kirim pembeli dari status dan unggahan ke website Anda. Pandoo Studio siap membuatkannya, konsultasi awal gratis."
    ]
  },
  {
    "h": "Hal yang tidak boleh dilewatkan",
    "p": [
      "Sebelum dipakai, baca setiap kalimat. Pastikan harga, jam buka, dan nomor telepon sudah benar. Buang klaim yang tidak bisa dibuktikan, seperti \"paling enak sekota\" atau \"100 persen alami\", karena pembeli yang merasa tertipu sulit kembali.",
      "Untuk foto, gunakan foto produk asli. Gambar buatan AI mungkin tampak menggoda, tetapi pembeli akan kecewa bila barang yang datang berbeda. Kejujuran tetap modal utama usaha kecil.",
      "Jaga juga data pelanggan. Tidak perlu memasukkan nama lengkap, nomor, atau alamat mereka ke dalam percakapan dengan AI. Cukup jelaskan situasinya secara umum."
    ]
  },
  {
    "h": "Contoh: sehari di sebuah katering rumahan",
    "p": [
      "Bayangkan pemilik katering rumahan yang menerima pesanan nasi kotak untuk acara akhir pekan. Ia meminta AI menyusun daftar persiapan berdasarkan jumlah kotak, lalu mengoreksinya sesuai pengalamannya sendiri, karena ia tahu porsi sambal di dapurnya berbeda dari perkiraan umum.",
      "Setelah itu ia meminta draf pesan konfirmasi untuk pemesan, lengkap dengan jumlah, waktu antar, dan total. Sore harinya ia memotret masakan asli, lalu meminta beberapa pilihan keterangan unggahan. Keputusan tetap di tangannya, tetapi waktu yang biasanya habis untuk memikirkan kalimat bisa dipakai untuk memasak."
    ]
  },
  {
    "h": "AI tidak menggantikan hubungan dengan pelanggan",
    "p": [
      "Pelanggan usaha kecil sering datang kembali karena merasa dikenal. Penjual hafal pesanan mereka, bertanya kabar, atau memberi tambahan kecil. Hal-hal seperti itu tidak bisa dibuat oleh mesin.",
      "Karena itu, hindari menyerahkan seluruh percakapan kepada jawaban otomatis. Pakai AI untuk menyiapkan bahan, lalu sampaikan dengan gaya Anda sendiri. Bila ada keluhan serius atau pesanan khusus, lebih baik menelepon atau menjawab langsung."
    ]
  },
  {
    "h": "Mulai pelan-pelan",
    "p": [
      "Tidak perlu mencoba semuanya sekaligus. Pilih satu pekerjaan yang paling menyita waktu, lalu coba selama seminggu. Catat apakah waktunya benar-benar terhemat dan apakah pelanggan menanggapi dengan baik.",
      "Kalau terasa membantu, simpan perintah yang hasilnya bagus agar bisa dipakai lagi. Lama-kelamaan Anda akan tahu cara meminta yang paling cocok dengan gaya usaha sendiri."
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
      intro={"Tanpa tim pemasaran pun, pemilik warung dan jasa kecil bisa terbantu AI. Kuncinya ada pada perintah yang jelas."}
      cover={{ src: '/images/artikel/ai-usaha.webp', alt: "Ilustrasi grafik batang yang menanjak" }}
      credit="Ilustrasi: Pandoo Studio."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
