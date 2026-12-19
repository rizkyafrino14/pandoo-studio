import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/website-sepi-pengunjung';
const title = "Website Sudah Jadi tapi Sepi Pengunjung? Periksa Lima Hal Ini Dulu";
const description =
  "Penyebab umum website usaha baru sepi pengunjung — belum terindeks Google, tautan belum disebar, isi belum jelas — dan langkah awal memperbaikinya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Memiliki website sering disamakan dengan membuka toko di jalan raya besar. Padahal website baru lebih mirip membuka toko yang rapi di sebuah gang baru: bagus, tetapi belum ada orang yang tahu alamatnya.",
      "Kalau website usaha Anda sudah online beberapa minggu tetapi sepi pengunjung, jangan langsung menyerah atau menyalahkan desainnya. Cek dulu lima hal dasar berikut."
    ]
  },
  {
    "h": "Pastikan sudah terindeks di Google",
    "p": [
      "Langkah paling dasar adalah mengecek apakah Google sudah mengetahui keberadaan halaman Anda. Coba ketik di pencarian Google: site:namadomainanda.com (ganti dengan alamat website Anda).",
      "Jika belum muncul, daftarkan website ke Google Search Console, kirim file sitemap.xml, lalu minta pengindeksan untuk halaman utama dan halaman layanan penting."
    ],
    "example": "Kalau hasil pencarian site:namausaha.id masih kosong, pengunjung tidak mungkin menemukan Anda lewat Google sebelum situsnya didaftarkan dan dirayapi."
  },
  {
    "h": "Sebarkan tautannya di semua pintu masuk",
    "p": [
      "Jangan menunggu Google bekerja sendirian. Cantumkan alamat website Anda di bio Instagram, TikTok, YouTube, profil WhatsApp Business, Profil Bisnis Google, hingga kemasan atau kartu nama.",
      "Tautan dari tempat-tempat yang sudah punya audiens akan membawa pengunjung pertama sekaligus memberi sinyal kepada Google bahwa website Anda aktif."
    ]
  },
  {
    "h": "Gunakan kata yang memang dicari pembeli",
    "p": [
      "Banyak website terlalu puitis pada judul utamanya — misalnya “Wujudkan Momen Istimewa Anda” — tanpa menyebut produk dan kota layanan. Mesin pencari maupun calon pembeli sama-sama bingung usaha Anda sebenarnya menjual apa.",
      "Tulis dengan lugas di judul dan paragraf awal: jenis layanan, siapa sasarannya, dan wilayah jangkauannya."
    ],
    "iklan": [
      "Website yang siap ditemukan dan mudah dipesan",
      "Di Pandoo Studio, struktur SEO dasar, judul halaman, sitemap, dan tombol WhatsApp sudah dirapikan sejak website pertama kali diluncurkan."
    ]
  },
  {
    "h": "Lengkapi informasi yang membuat orang betah",
    "p": [
      "Kalaupun pengunjung sudah datang, mereka akan cepat menutup halaman kalau tidak langsung menemukan jawaban dasar: kisaran harga, contoh hasil, alamat, jam buka, dan cara menghubungi.",
      "Semakin jelas informasinya, semakin besar peluang pengunjung berpindah dari sekadar melihat menjadi mengirim pesan WhatsApp."
    ]
  },
  {
    "h": "Beri waktu dan tambahkan isi yang berguna",
    "p": [
      "Untuk domain baru, lalu lintas pencarian biasanya tidak meledak dalam seminggu. Google butuh waktu beberapa minggu sampai beberapa bulan untuk menilai konsistensi dan kepercayaan situs Anda.",
      "Menulis panduan singkat yang menjawab pertanyaan umum pelanggan — misalnya cara merawat produk atau daftar persiapan sebelum memesan — membantu halaman Anda menjangkau orang yang baru mencari informasi."
    ],
    "baca": [
      "/artikel/info-wajib-website-usaha",
      "Lima informasi wajib di website usaha agar pembeli tidak ragu"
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
      intro={"Website baru yang sepi bukan berarti gagal. Biasanya hanya belum dikenalkan ke Google dan belum ditaruh di tempat yang dilihat pelanggan."}
      cover={{ src: '/images/artikel/website-sepi.webp', alt: "Laptop terbuka di atas meja kayu dekat jendela bersama buku catatan dan tanaman hijau" }}
      credit="Foto oleh Radek Grzybowski di Unsplash (CC0 melalui Wikimedia Commons)."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
