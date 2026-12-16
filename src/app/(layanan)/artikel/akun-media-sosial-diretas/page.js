import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/akun-media-sosial-diretas';
const title = "Akun Instagram atau Facebook Diretas? Begini Cara Merebutnya Kembali";
const description =
  "Langkah saat akun media sosial diretas: amankan email, pakai jalur pemulihan resmi, peringatkan pengikut, dan cegah terulang.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Akun dengan banyak teman adalah barang berharga bagi penipu, karena pengikut Anda percaya pada nama Anda. Itu sebabnya dua pekerjaan harus berjalan bersamaan: mengambil kembali akunnya dan mencegah orang lain tertipu."
    ]
  },
  {
    "h": "Amankan email dan nomor dulu",
    "p": [
      "Masuk ke email yang terhubung dengan akun itu, ganti kata sandinya, keluarkan perangkat yang tidak dikenal, dan periksa apakah ada aturan penerusan email yang bukan buatan Anda.",
      "Kalau email ikut dikuasai orang, pulihkan itu lebih dulu. Selama email terbuka, akun lain bisa direbut lagi."
    ]
  },
  {
    "h": "Pakai jalur pemulihan resmi",
    "p": [
      "Untuk Instagram buka instagram.com/hacked, dan untuk Facebook buka facebook.com/hacked. Kerjakan dari perangkat dan tempat yang biasa Anda pakai bila memungkinkan.",
      "Cari juga email pemberitahuan dari platform tentang perubahan email atau kata sandi. Sering ada tautan untuk membatalkannya. Pastikan pengirimnya benar sebelum mengklik."
    ]
  },
  {
    "h": "Peringatkan orang hari itu juga",
    "p": [
      "Gunakan status WhatsApp, akun lain, atau minta beberapa teman mengunggah peringatan. Sebutkan dengan jelas bahwa Anda tidak sedang berjualan atau meminjam uang.",
      "Bila ada yang sudah mentransfer, sarankan mereka menghubungi banknya segera, menyimpan bukti, dan melapor ke polisi."
    ],
    "example": "Akun IG saya sedang diambil orang. Semua postingan jualan dan pesan minta uang itu bukan saya. Mohon jangan transfer, dan bantu laporkan akunnya.",
    "iklan": [
      "Jangan titipkan seluruh usaha pada satu akun",
      "Kalau akun media sosial hilang, website dengan domain sendiri tetap berdiri dan pelanggan tahu ke mana mencari Anda. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Waspadai penolong palsu",
    "p": [
      "Begitu Anda mengeluh di kolom komentar, akan muncul akun yang menawarkan jasa hacker untuk mengembalikan akun. Hampir pasti itu penipuan kedua.",
      "Jangan membayar, jangan memberikan kode verifikasi, dan jangan memasang aplikasi yang mereka kirim."
    ]
  },
  {
    "h": "Setelah akun kembali",
    "p": [
      "Ganti kata sandi dengan yang unik, aktifkan verifikasi dua langkah memakai aplikasi autentikator, dan simpan kode cadangannya di kertas. Periksa daftar perangkat dan aplikasi pihak ketiga yang punya akses.",
      "Ingat apa yang terjadi sebelum akun hilang. Kalau ada tautan undian, formulir, atau aplikasi yang sempat Anda isi, di situlah pelajaran untuk lain kali."
    ],
    "baca": [
      "/artikel/kata-sandi-akun-usaha",
      "Cara mengatur kata sandi akun usaha"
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
      intro={"Teman mengirim tangkapan layar: akun Anda sedang menjual iPhone murah dan meminta DP. Padahal Anda sedang menjemur baju."}
      cover={{ src: '/images/artikel/akun-diretas.webp', alt: "Seseorang memegang ponsel dengan media sosial di layarnya" }}
      credit="Foto oleh Berke Citak di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
