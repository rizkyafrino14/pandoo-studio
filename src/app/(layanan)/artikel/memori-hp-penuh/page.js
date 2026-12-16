import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/memori-hp-penuh';
const title = "Memori HP Penuh Terus? Bersihkan Ini Dulu Sebelum Beli HP Baru";
const description =
  "Cara mengosongkan memori ponsel tanpa kehilangan yang penting: cadangkan foto, bersihkan WhatsApp, dan hapus aplikasi tak terpakai.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Ponsel yang memorinya penuh menjadi lambat, gagal memperbarui aplikasi, dan kadang menolak menerima pesan bergambar. Banyak orang mengira sudah waktunya ganti ponsel, padahal sebagian besar ruangnya dimakan hal yang tidak pernah dibuka lagi."
    ]
  },
  {
    "h": "Cadangkan dulu, baru hapus",
    "p": [
      "Urutan ini tidak boleh terbalik. Salin foto dan video penting ke laptop, flashdisk, atau penyimpanan awan, lalu buka beberapa berkasnya di sana untuk memastikan benar-benar terbaca.",
      "Setelah yakin, barulah hapus dari ponsel. Ingat bahwa di galeri yang tersinkron, menghapus di ponsel dapat ikut menghapus salinan di awan."
    ]
  },
  {
    "h": "Bersihkan WhatsApp",
    "p": [
      "Di WhatsApp, buka Setelan, lalu Penyimpanan dan data, lalu Kelola penyimpanan. Di sana terlihat grup dan percakapan mana yang paling gemuk, lengkap dengan berkas yang diteruskan berkali-kali.",
      "Matikan juga unduhan media otomatis untuk grup yang ramai."
    ],
    "example": "Satu grup keluarga dengan video ucapan dan rekaman acara bisa menyimpan beberapa gigabyte sendirian."
  },
  {
    "h": "Urutkan dari yang terbesar",
    "p": [
      "Di pengaturan penyimpanan ponsel, lihat kategori yang paling besar. Video panjang, rekaman layar, dan film unduhan biasanya memimpin.",
      "Hapus aplikasi yang tidak dibuka tiga bulan terakhir, kosongkan folder unduhan, dan periksa folder sampah galeri karena berkas di sana masih memakan tempat. Hindari aplikasi pembersih yang tidak jelas asalnya."
    ],
    "iklan": [
      "Foto produk tidak harus menumpuk di galeri",
      "Katalog di website menyimpan foto dagangan Anda di satu tempat yang bisa dikirim ke pembeli dengan satu tautan. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Jaga supaya tidak penuh lagi",
    "p": [
      "Jadwalkan lima belas menit setiap akhir bulan untuk mencadangkan dan membersihkan. Untuk ponsel usaha, pisahkan foto dagangan ke albumnya sendiri sejak awal.",
      "Kalau setelah semua ini ruangnya tetap tidak cukup untuk pekerjaan harian, barulah ponsel baru menjadi pembelian yang masuk akal."
    ],
    "baca": [
      "/artikel/foto-produk-dengan-hp",
      "Cara memotret produk dengan HP"
    ]
  },
  {
    "h": "Aplikasi yang diam-diam membesar",
    "p": [
      "Aplikasi video pendek, peramban, dan peta menyimpan data sementara yang terus bertambah. Di banyak ponsel Android, cache bisa dihapus dari menu informasi aplikasi tanpa menghapus akun.",
      "Bedakan dua tombol yang letaknya berdekatan. Hapus cache membuang data sementara, sedangkan hapus data atau hapus penyimpanan dapat membuang akun, riwayat, dan berkas di aplikasi itu. Baca dulu sebelum menekan."
    ]
  },
  {
    "h": "Saat akan membeli yang baru",
    "p": [
      "Kalau akhirnya harus ganti, lihat kapasitas penyimpanan sebelum melihat kameranya. Perkirakan kebutuhan dua atau tiga tahun ke depan, dan ingat bahwa sebagian ruang sudah terpakai oleh sistem.",
      "Sebelum ponsel lama dijual atau diberikan, cadangkan isinya, keluarkan semua akun, cabut kartu SIM dan kartu memori, lalu lakukan reset pabrik."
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
      intro={"Mau memotret momen penting, dan yang muncul justru tulisan: penyimpanan hampir penuh."}
      cover={{ src: '/images/artikel/memori-hp.webp', alt: "Tangan memegang ponsel putih" }}
      credit="Foto oleh Nathana Rebouças di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
