import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/website-atau-instagram';
const title = "Website atau Instagram, Mana yang Lebih Penting untuk Usaha Kecil? Ini Penjelasannya";
const description =
  "Perbedaan fungsi website dan media sosial, kapan cukup Instagram dulu, dan cara memakai keduanya bersama.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "Pertanyaan yang sering muncul",
    "p": [
      "Pemilik warung, salon, bengkel, sampai jasa katering kerap bertanya: kalau sudah punya Instagram, apakah website masih diperlukan? Pertanyaan itu wajar, sebab membuat akun media sosial gratis, sedangkan website perlu biaya pembuatan dan perpanjangan tiap tahun.",
      "Jawabannya tergantung pada cara pelanggan menemukan usaha Anda dan hal apa yang mereka tanyakan sebelum membeli. Dengan melihat dua hal itu, pilihannya menjadi jauh lebih jelas."
    ]
  },
  {
    "h": "Instagram: tempat orang melihat hal baru",
    "p": [
      "Instagram cocok untuk memperlihatkan sesuatu yang terus berubah, misalnya menu hari ini, proses pengerjaan, hasil potongan rambut, atau stok yang baru datang. Orang melihatnya sambil lalu, lalu menyimpan atau membagikan yang menarik.",
      "Karena sifatnya seperti linimasa, informasi penting cepat tenggelam. Harga yang diunggah bulan lalu harus dicari dengan menggulir ke bawah. Alamat dan jam buka sering hanya tertulis singkat di bio, sehingga calon pembeli akhirnya bertanya lewat pesan."
    ]
  },
  {
    "h": "Website: tempat orang mencari jawaban",
    "p": [
      "Website menyimpan jawaban yang tetap: apa yang dijual, berapa harganya, di mana lokasinya, jam berapa buka, dan bagaimana cara memesan. Semuanya tersusun dalam satu alamat dan tidak bergeser oleh unggahan baru.",
      "Website juga bisa muncul di hasil pencarian Google. Orang yang mengetik \"katering nasi kotak\" beserta nama kotanya sedang berniat membeli. Mereka berbeda dengan orang yang kebetulan melewati unggahan Anda saat bersantai."
    ],
    "baca": [
      "/artikel/daftar-usaha-di-google",
      "Cara mendaftarkan usaha di Google"
    ]
  },
  {
    "h": "Contoh kasus: usaha katering rumahan",
    "p": [
      "Bayangkan sebuah katering rumahan yang rajin mengunggah foto masakan. Fotonya disukai banyak orang, tetapi setiap hari pemiliknya menjawab pertanyaan yang sama: minimal pesan berapa, apakah bisa diantar, dan berapa harga per kotak.",
      "Dengan satu halaman berisi paket, harga, minimal pesanan, dan wilayah antar, pemilik cukup mengirim tautannya. Calon pembeli membaca sendiri, lalu menghubungi ketika sudah tahu apa yang diinginkan. Instagram tetap dipakai untuk memancing perhatian."
    ]
  },
  {
    "h": "Kapan cukup memakai media sosial dulu",
    "p": [
      "Tidak semua usaha harus punya website sekarang juga. Media sosial dan WhatsApp masih cukup bila kondisinya seperti ini:"
    ],
    "list": [
      "Usaha baru dicoba dan jenis produknya masih sering berganti",
      "Pembeli hampir semuanya tetangga dan kenalan",
      "Belum ada waktu untuk melayani pesan dari orang baru",
      "Modal masih lebih dibutuhkan untuk stok atau peralatan"
    ]
  },
  {
    "h": "Tanda sudah waktunya punya website",
    "list": [
      "Pertanyaan yang sama datang berulang kali lewat pesan",
      "Calon pelanggan dari luar daerah mulai bertanya",
      "Anda menawarkan jasa ke kantor, sekolah, atau instansi yang ingin melihat profil usaha",
      "Usaha sejenis muncul di Google, sedangkan usaha Anda tidak",
      "Anda ingin alamat resmi yang bisa dicantumkan di kartu nama dan spanduk"
    ],
    "baca": [
      "/artikel/biaya-membuat-website-umkm",
      "Berapa biaya membuat website untuk UMKM"
    ]
  },
  {
    "h": "Cara memakai keduanya bersama",
    "p": [
      "Taruh tautan website di bio Instagram dan tautan Instagram di website. Unggahan menarik perhatian, website menjawab rinciannya, lalu WhatsApp menutup pesanan.",
      "Contoh kalimat yang bisa dipakai saat menjawab komentar:"
    ],
    "example": "Menu lengkap dan harga ada di tautan bio ya, Kak. Kalau mau pesan, tinggal tekan tombol WhatsApp di sana."
  },
  {
    "h": "Pertanyaan yang sering diajukan",
    "qa": [
      [
        "Apakah website bisa menggantikan Instagram?",
        "Tidak. Website kurang cocok untuk obrolan harian dan kabar cepat. Keduanya saling melengkapi."
      ],
      [
        "Apakah dengan website usaha pasti muncul di halaman pertama Google?",
        "Tidak pasti. Website membuat usaha bisa ditemukan, tetapi peringkatnya dipengaruhi isi halaman, persaingan, dan waktu."
      ],
      [
        "Website sederhana satu halaman apakah cukup?",
        "Untuk banyak usaha kecil, cukup. Asalkan berisi produk, harga, lokasi, jam buka, dan cara memesan yang jelas."
      ]
    ]
  },
  {
    "h": "Kesimpulan",
    "p": [
      "Pilih berdasarkan kebutuhan, bukan ikut-ikutan. Kalau pelanggan masih sedikit dan dekat, rawat media sosial lebih dulu. Kalau pertanyaan makin banyak dan jangkauan ingin diperluas, website menjadi tempat yang merapikan semuanya."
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
      intro={"Banyak pemilik usaha merasa cukup dengan Instagram. Sebagian lain buru-buru membuat website. Sebelum memilih, pahami dulu bahwa keduanya mengerjakan tugas yang berbeda."}
      cover={{ src: '/images/artikel/website-instagram.webp', alt: "Sudut kedai kopi dengan meja di dekat jendela" }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
