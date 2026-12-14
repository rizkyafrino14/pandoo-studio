import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/kata-sandi-akun-usaha';
const title = "Satu Kata Sandi untuk Semua Akun? Kebiasaan Ini Bisa Membahayakan Usaha Anda";
const description =
  "Cara membuat kata sandi yang kuat, menyimpannya dengan aman, mengaktifkan verifikasi dua langkah, dan mengatur akses karyawan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Usaha kecil kini punya banyak pintu digital: email untuk mendaftar, akun media sosial untuk promosi, toko di marketplace, sampai aplikasi bank. Agar tidak lupa, banyak pemilik memakai satu kata sandi untuk semuanya.",
      "Kebiasaan itu memang praktis, tetapi rapuh. Bila satu layanan mengalami kebocoran data, penjahat akan mencoba kombinasi email dan kata sandi yang sama di layanan lain."
    ]
  },
  {
    "h": "Panjang lebih penting daripada rumit",
    "p": [
      "Kata sandi yang panjang lebih sulit ditebak daripada kata pendek yang diberi banyak simbol. Salah satu cara yang mudah diingat adalah merangkai beberapa kata yang tidak berhubungan.",
      "Hindari nama usaha, tanggal lahir, nomor telepon, dan urutan seperti 123456. Informasi semacam itu mudah dicari, apalagi bila pernah diunggah ke media sosial."
    ]
  },
  {
    "h": "Bedakan untuk tiap akun penting",
    "p": [
      "Paling tidak, email utama dan aplikasi keuangan harus punya kata sandi tersendiri. Email adalah kunci utama, karena dari sanalah kata sandi layanan lain bisa diatur ulang.",
      "Kalau terlalu banyak untuk diingat, gunakan pengelola kata sandi, baik yang tersedia di ponsel dan peramban maupun aplikasi khusus yang tepercaya. Mencatat di buku juga bisa diterima asalkan bukunya disimpan di tempat yang aman, bukan di laci kasir."
    ],
    "baca": [
      "/artikel/mengamankan-whatsapp-usaha",
      "Cara mengamankan WhatsApp usaha"
    ]
  },
  {
    "h": "Aktifkan verifikasi dua langkah",
    "p": [
      "Dengan verifikasi dua langkah, orang yang tahu kata sandi Anda masih memerlukan kode tambahan dari ponsel atau aplikasi autentikator. Fitur ini tersedia di sebagian besar layanan besar, biasanya pada menu keamanan.",
      "Simpan kode cadangan yang diberikan saat mengaktifkannya. Kode itu berguna ketika ponsel hilang atau rusak."
    ],
    "iklan": [
      "Website usaha yang dikelola dengan rapi",
      "Pandoo Studio membantu menyiapkan website, domain, dan hosting, serta menjelaskan akun apa saja yang Anda miliki."
    ]
  },
  {
    "h": "Atur siapa yang boleh masuk",
    "p": [
      "Jangan membagikan kata sandi utama kepada banyak orang. Banyak layanan menyediakan peran admin atau staf, sehingga karyawan bisa bekerja tanpa memegang kendali penuh.",
      "Ketika seseorang berhenti bekerja, segera cabut aksesnya dan ganti kata sandi yang pernah ia ketahui. Ini bukan soal tidak percaya, melainkan kebiasaan baik yang berlaku untuk siapa saja."
    ]
  },
  {
    "h": "Gambaran kerugiannya",
    "p": [
      "Bayangkan akun media sosial sebuah usaha diambil alih. Unggahan lama dihapus, pengikut menerima tawaran palsu, dan pemiliknya tidak bisa masuk untuk menjelaskan. Membangun akun baru berarti mulai lagi dari nol.",
      "Karena emailnya memakai kata sandi yang sama, toko online dan akun lain ikut terancam. Ini hanya gambaran, tetapi rantai seperti itulah yang hendak diputus dengan kata sandi yang berbeda."
    ]
  },
  {
    "h": "Mulai dari yang paling penting",
    "p": [
      "Mengganti semua kata sandi dalam satu malam terasa berat. Urutkan saja: email utama lebih dulu, lalu aplikasi bank dan dompet digital, kemudian media sosial dan toko online, baru layanan lainnya.",
      "Buat daftar akun yang dimiliki usaha, siapa yang memegangnya, dan email apa yang dipakai untuk mendaftar. Daftar itu tidak perlu memuat kata sandinya, tetapi sangat membantu ketika ada karyawan berganti atau ponsel hilang."
    ]
  },
  {
    "h": "Waspada halaman masuk palsu",
    "p": [
      "Kata sandi terkuat pun tidak berguna bila diketik di halaman palsu. Periksa alamat situs sebelum memasukkannya, dan jangan mengikuti tautan \"akun Anda diblokir\" yang datang tiba-tiba.",
      "Kalau ragu, tutup pesan itu lalu buka aplikasinya langsung. Bila memang ada masalah, pemberitahuannya akan muncul di sana."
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
      intro={"Email, toko online, media sosial, dan rekening sering dibuka dengan kata sandi yang sama. Sekali bocor, semuanya terbuka."}
      cover={{ src: '/images/artikel/sandi-usaha.webp', alt: "Tangan mengetik di laptop" }}
      credit="Foto oleh Kaitlyn Baker di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
