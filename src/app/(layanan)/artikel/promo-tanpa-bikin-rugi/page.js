import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/promo-tanpa-bikin-rugi';
const title = "Promo Ramai tapi Untung Menipis? Begini Cara Membuat Diskon yang Tidak Bikin Rugi";
const description =
  "Cara menghitung batas diskon, memilih bentuk promo, menulis syarat yang jelas, dan menilai hasil promo untuk usaha kecil.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Diskon adalah cara paling cepat menarik perhatian. Tulisan \"potongan harga\" di depan warung atau di status WhatsApp hampir selalu dibaca orang. Karena mudah, banyak penjual langsung memasang angka tanpa sempat menghitung.",
      "Masalahnya baru terasa di akhir pekan: stok habis, tenaga terkuras, tetapi uang yang tersisa tidak bertambah. Promo yang baik bukan yang paling besar potongannya, melainkan yang punya tujuan dan batas."
    ]
  },
  {
    "h": "Tentukan tujuannya lebih dulu",
    "p": [
      "Setiap promo sebaiknya menjawab satu kebutuhan. Apakah ingin menghabiskan stok yang hampir lewat masa jualnya, memperkenalkan menu baru, mengisi jam yang sepi, atau mengajak pelanggan lama kembali?",
      "Tujuan itu menentukan bentuknya. Mengisi jam sepi cukup dengan penawaran di jam tertentu. Memperkenalkan produk baru lebih cocok dengan harga perkenalan dalam waktu singkat. Tanpa tujuan, potongan harga hanya memberi keringanan kepada orang yang memang sudah akan membeli."
    ]
  },
  {
    "h": "Hitung modal sebelum memotong harga",
    "p": [
      "Catat seluruh biaya satu produk: bahan, kemasan, gas, ongkos, dan tenaga. Selisih antara harga jual dan biaya itulah ruang yang tersedia untuk diskon.",
      "Sebagai ilustrasi, sebuah menu dijual Rp 20.000 dengan biaya Rp 13.000, sehingga sisanya Rp 7.000. Diskon 20 persen memotong Rp 4.000 dan menyisakan Rp 3.000. Artinya penjual harus menjual lebih dari dua kali lipat porsi hanya untuk memperoleh sisa yang sama seperti sebelum promo.",
      "Hitungan sederhana ini sering mengubah keputusan. Potongan yang terlihat kecil bagi pembeli bisa sangat besar bagi kantong penjual."
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan usaha kecil"
    ]
  },
  {
    "h": "Pilih bentuk yang lebih aman",
    "p": [
      "Potongan langsung bukan satu-satunya pilihan. Paket gabungan membuat pembeli mengambil lebih banyak, misalnya makanan dan minuman dengan harga sedikit lebih hemat. Bonus berupa barang yang modalnya rendah sering terasa lebih menyenangkan daripada potongan uang.",
      "Ada pula kartu langganan sederhana: beli beberapa kali, dapat satu gratis. Cara ini memberi alasan untuk kembali, bukan hanya datang sekali saat harga turun."
    ],
    "iklan": [
      "Promo lebih mudah dibagikan lewat satu tautan",
      "Pandoo Studio membuat website berisi daftar harga, penawaran terbaru, dan tombol pesan lewat WhatsApp."
    ]
  },
  {
    "h": "Tulis syarat dengan jelas",
    "p": [
      "Sebagian besar keributan soal promo muncul dari syarat yang tidak disebutkan. Cantumkan kapan berlaku, sampai kapan, untuk produk apa, berapa jumlah maksimal, dan apakah bisa digabung dengan penawaran lain.",
      "Jangan menaikkan harga lebih dulu lalu memberi diskon. Pelanggan yang mengetahuinya akan merasa dibohongi, dan kepercayaan jauh lebih sulit dipulihkan daripada stok yang tidak terjual."
    ],
    "example": "Beli 2 ayam geprek gratis 1 es teh. Berlaku Senin sampai Kamis pukul 14.00–17.00, selama persediaan ada."
  },
  {
    "h": "Contoh: promo di jam sepi",
    "p": [
      "Bayangkan sebuah warung yang ramai saat makan siang tetapi lengang menjelang sore. Sewa tempat dan listrik tetap berjalan, sementara bahan yang sudah disiapkan belum tentu habis.",
      "Daripada memberi diskon sepanjang hari, pemiliknya bisa menawarkan paket ringan khusus pukul dua sampai lima. Pembeli siang tetap membayar harga biasa, sedangkan jam sepi mendapat alasan untuk didatangi. Setelah dua atau tiga minggu, catatan penjualan akan memperlihatkan apakah cara itu berhasil."
    ]
  },
  {
    "h": "Kabarkan lewat saluran yang tepat",
    "p": [
      "Promo terbaik pun tidak berguna bila tidak diketahui orang. Sampaikan lewat tempat yang biasa dilihat pelanggan: tulisan di depan warung, status WhatsApp, unggahan media sosial, atau pesan kepada pelanggan lama yang memang bersedia menerimanya.",
      "Gunakan satu kalimat yang langsung menjelaskan keuntungannya, lalu sebutkan batas waktunya. Hindari mengirim pesan berulang-ulang, karena pelanggan bisa memblokir nomor yang terasa mengganggu."
    ]
  },
  {
    "h": "Nilai hasilnya setelah selesai",
    "p": [
      "Bandingkan penjualan dan sisa uang selama promo dengan hari biasa. Perhatikan juga apakah ada pembeli baru yang datang lagi setelah promo berakhir.",
      "Kalau keuntungan turun dan tidak ada yang kembali, bentuk promo itu tidak perlu diulang. Kalau berhasil, simpan catatannya agar bisa dipakai lagi di waktu yang tepat. Promo yang terlalu sering justru membuat pelanggan menunda membeli sampai harga turun."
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
      intro={"Antrean panjang terlihat menyenangkan. Namun promo tanpa hitungan bisa membuat penjual bekerja lebih keras untuk hasil yang lebih sedikit."}
      cover={{ src: '/images/artikel/promo-usaha.webp', alt: "Pemilik toko berdiri di dalam tokonya" }}
      credit="Foto oleh Centre for Ageing Better di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
