import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/merek-usaha-ditiru-orang';
const title = "Nama Usaha Mirip atau Ditiru Orang Lain? Cek Merek Sebelum Cetak Kemasan";
const description =
  "Pentingnya mengecek nama usaha di PDKI Indonesia sebelum cetak kemasan, tarif resmi daftar merek UMK di DJKI, dan langkah awal menghadapi akun tiruan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Banyak pemilik usaha kecil telanjur jatuh cinta dengan nama buatannya, langsung mencetak ribuan stiker dan kemasan, lalu baru sadar ada usaha lain memakai nama serupa — atau bahkan sudah mendaftarkannya lebih dulu.",
      "Mengecek nama sejak awal hanya makan waktu lima menit, jauh lebih murah daripada mengganti semua kemasan dan mengulang kepercayaan pembeli."
    ]
  },
  {
    "h": "Cek dulu sebelum cetak kemasan",
    "p": [
      "Sebelum memesan logo, spanduk, atau kemasan dalam jumlah banyak, buka pangkalan data resmi DJKI di pdki-indonesia.dgip.go.id. Masukkan nama usaha Anda di kolom pencarian merek.",
      "Jangan hanya mencari ejaan yang sama persis. Perhatikan juga nama yang bunyinya hampir sama pada kategori barang atau jasa yang sejenis, karena kemiripan bunyi pun bisa membuat pendaftaran ditolak."
    ],
    "example": "Kalau Anda menjual minuman kopi kemasan, cari juga variasi ejaan seperti “Kopi Senja”, “Kopi Sendja”, atau “Senja Coffee” di kelas barang minuman."
  },
  {
    "h": "Cek nama domain dan akun media sosial",
    "p": [
      "Sekalian cek apakah nama domain (.com atau .id) dan username Instagram atau TikTok masih tersedia. Nama usaha yang konsisten di kemasan, media sosial, dan alamat website jauh lebih mudah diingat pelanggan.",
      "Kalau nama yang Anda incar sudah ramai dipakai akun jualan lain di bidang serupa, pertimbangkan variasi nama yang lebih khas agar tidak saling tertukar."
    ],
    "iklan": [
      "Amankan alamat resmi usaha Anda",
      "Website dengan nama domain sendiri membantu pelanggan membedakan usaha asli dari akun tiruan. Pandoo Studio bisa membantu menyiapkan dari awal."
    ]
  },
  {
    "h": "Tarif khusus UMK untuk daftar merek",
    "p": [
      "Di Indonesia, perlindungan merek berlaku sejak tanggal pendaftaran diterima dan dilindungi selama 10 tahun. Pendaftaran resmi dilakukan melalui portal merek.dgip.go.id.",
      "Untuk pelaku usaha mikro dan kecil (UMK), tarif resmi pendaftaran merek baru adalah Rp 500.000 per kelas barang/jasa (jauh lebih ringan dibanding tarif umum). Syaratnya, siapkan bukti skala UMK seperti NIB mikro/kecil, surat rekomendasi dinas terkait, sertifikat Perseroan Perorangan, atau surat pernyataan UMK."
    ]
  },
  {
    "h": "Langkah kalau ada akun atau toko tiruan",
    "p": [
      "Kalau suatu hari Anda menemukan akun palsu yang mencatut foto produk atau nama usaha, kumpulkan bukti tangkapan layar lengkap beserta tautan dan nomor kontaknya. Pasang pengumuman singkat di saluran resmi bahwa Anda hanya bertransaksi lewat nomor dan alamat yang tertera.",
      "Laporkan akun tiruan lewat fitur laporan di platform terkait. Jika nama Anda sudah terdaftar sebagai merek resmi, Anda memiliki dasar hukum yang jauh lebih kuat untuk menindaklanjutinya."
    ]
  },
  {
    "h": "Mulai dari satu nama yang khas",
    "p": [
      "Nama yang terlalu umum — seperti “Warung Enak” atau “Kue Lezat” — sulit dilindungi karena dipakai banyak orang. Gabungkan dengan kata unik yang tetap mudah diucapkan dan dieja.",
      "Periksa dulu di PDKI dan cek ulang tarif resmi terbaru di situs DJKI karena ketentuan PNBP dapat diperbarui sewaktu-waktu."
    ],
    "sumber": [
      ["https://pdki-indonesia.dgip.go.id", "Pangkalan Data Kekayaan Intelektual (PDKI Indonesia)"],
      ["https://www.dgip.go.id", "Direktorat Jenderal Kekayaan Intelektual (dgip.go.id)"]
    ],
    "baca": [
      "/artikel/kemasan-produk-umkm",
      "Cara membuat kemasan produk UMKM lebih meyakinkan"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-19"
      intro={"Mengganti nama usaha di tengah jalan terasa berat. Lebih baik pastikan aman dulu sebelum stiker, kemasan, dan papan toko dicetak."}
      cover={{ src: '/images/artikel/merek-usaha.webp', alt: "Meja studio dengan label kertas polos, kotak kemasan, dan stempel kayu" }}
      credit="Foto oleh kristinewade (CC BY) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
