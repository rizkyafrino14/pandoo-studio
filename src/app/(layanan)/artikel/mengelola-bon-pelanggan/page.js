import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/mengelola-bon-pelanggan';
const title = "Pelanggan Minta Ngebon Dulu? Begini Cara Mengaturnya agar Usaha Tak Macet";
const description =
  "Cara mengelola bon atau utang pelanggan di warung dan usaha kecil: batas, pencatatan, dan cara menagih yang sopan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Memberi bon adalah bagian dari hidup bertetangga. Banyak warung bertahan puluhan tahun justru karena pemiliknya mau percaya ketika orang sedang sempit. Menolak sama sekali sering terasa tidak mungkin.",
      "Yang merusak usaha biasanya bukan bon itu sendiri, melainkan bon tanpa batas dan tanpa catatan. Uang untuk belanja stok besok sedang berada di saku orang lain, dan pemiliknya baru sadar ketika rak mulai kosong."
    ]
  },
  {
    "h": "Tentukan batas sebelum ada yang meminta",
    "p": [
      "Hitung berapa uang yang sanggup Anda biarkan di luar tanpa mengganggu belanja stok. Itulah plafon total. Lalu tetapkan batas per orang dan batas waktu, misalnya paling banyak dua ratus ribu dan lunas dalam sebulan.",
      "Membuat aturan di awal jauh lebih mudah daripada memutuskan di depan orangnya. Ketika harus menolak, Anda cukup menunjuk aturan yang berlaku untuk semua."
    ],
    "example": "Boleh bon sampai Rp 200.000, lunas paling lambat tanggal 5. Bon baru dibuka lagi setelah yang lama selesai."
  },
  {
    "h": "Catat di depan orangnya",
    "p": [
      "Setiap bon dicatat saat itu juga: tanggal, barang, jumlah, dan sisa. Sebutkan totalnya kepada pelanggan atau tunjukkan catatannya. Banyak perselisihan terjadi karena dua orang mengingat angka yang berbeda.",
      "Untuk jumlah yang agak besar, kirim ringkasannya lewat WhatsApp. Pesan itu menjadi catatan bersama yang tidak bergantung pada ingatan siapa pun."
    ]
  },
  {
    "h": "Ingatkan sebelum jatuh tempo",
    "p": [
      "Menagih terasa canggung karena biasanya baru dilakukan ketika sudah kesal. Balik urutannya. Kirim pengingat ringan dua hari sebelum tanggalnya, saat nadanya masih bisa santai.",
      "Lakukan secara pribadi. Menempel nama di dinding atau menagih di grup warga mempermalukan orang, merusak hubungan, dan dapat berbuntut masalah hukum."
    ],
    "iklan": [
      "Catatan rapi, pelayanan juga rapi",
      "Informasi harga dan cara bayar yang tertulis jelas di website mengurangi salah paham sejak awal. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Kalau sudah lewat",
    "p": [
      "Tanyakan dulu apa yang terjadi. Orang yang sedang kesulitan sering bersedia mencicil kalau diberi jalan. Sepakati angka dan tanggal yang realistis, tulis, dan hentikan bon baru sampai selesai.",
      "Jika berbulan-bulan tidak ada kabar, putuskan seberapa besar tenaga yang masuk akal untuk mengejarnya. Keluarkan jumlah itu dari hitungan uang belanja Anda, supaya rencana usaha tidak bersandar pada uang yang mungkin tidak kembali."
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan usaha kecil"
    ]
  },
  {
    "h": "Beri jalan keluar selain bon",
    "p": [
      "Kadang orang ngebon hanya karena tidak membawa uang tunai. Menyediakan QRIS atau transfer menghilangkan sebagian permintaan itu. Untuk yang anggarannya ketat, kemasan lebih kecil dengan harga terjangkau juga bisa menjadi pilihan.",
      "Tujuannya tetap sama: pelanggan merasa dibantu, dan usaha Anda masih punya uang untuk buka besok pagi."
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
      intro={"“Catat dulu ya, Bu. Gajian saya bayar.” Kalimat pendek yang bisa berubah menjadi modal yang tak pernah pulang."}
      cover={{ src: '/images/artikel/bon-pelanggan.webp', alt: "Pulpen di atas buku catatan hitam" }}
      credit="Foto oleh Pavel Polívka di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
