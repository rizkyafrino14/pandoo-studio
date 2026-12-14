import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/layanan-pesan-antar-makanan';
const title = "Mau Buka Layanan Pesan Antar Sendiri? Jangan Sampai Makanan Basi di Jalan";
const description =
  "Persiapan layanan antar untuk usaha makanan rumahan: area antar, ongkos kirim, kemasan, keamanan pangan, dan jadwal.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Banyak pemilik usaha makanan mulai mengantar karena diminta pelanggan. Awalnya hanya ke tetangga, lalu ke kantor seberang, lalu ke perumahan yang jaraknya setengah jam. Tanpa aturan, ongkos dan waktu yang habis di jalan bisa lebih besar daripada untungnya."
    ]
  },
  {
    "h": "Kemasan yang bertahan di perjalanan",
    "p": [
      "Makanan yang enak di warung bisa tiba berantakan setelah melewati jalan berlubang. Pilih wadah yang menutup rapat dan aman untuk makanan panas, beri lapisan agar tidak bergeser di dalam tas, dan letakkan yang berkuah dalam posisi tegak. Cobalah dulu dengan mengantar ke rumah sendiri lalu periksa isinya.",
      "Tempelkan label berisi nama pemesan, jumlah porsi, dan tingkat pedas. Saat pesanan menumpuk, label sederhana mencegah bungkusan tertukar. Sertakan juga anjuran singkat bahwa makanan sebaiknya segera disantap."
    ]
  },
  {
    "h": "Tentukan area dan jam antar",
    "p": [
      "Mulailah dari radius yang dekat, misalnya wilayah yang bisa ditempuh sekitar lima belas menit. Tetapkan jam terima pesanan dan jam berangkat. Pesanan yang dikumpulkan lalu diantar searah jauh lebih hemat daripada bolak-balik satu per satu.",
      "Umumkan batas itu dengan jelas. Pelanggan lebih mudah menerima jawaban \"belum menjangkau daerah itu\" daripada menunggu lama tanpa kepastian."
    ]
  },
  {
    "h": "Keselamatan pengantar lebih penting dari kecepatan",
    "p": [
      "Janji antar yang terlalu cepat mendorong pengantar ngebut atau memeriksa ponsel sambil berkendara. Beri perkiraan waktu yang longgar, pastikan alamat dibuka sebelum berangkat, dan minta pengantar menepi bila perlu membalas pesan.",
      "Sediakan jas hujan, tempat barang yang terpasang kuat, dan uang kembalian secukupnya. Jika pesanan sedang membeludak, lebih baik menutup penerimaan untuk sementara daripada memaksakan semuanya dan mengecewakan pelanggan."
    ]
  },
  {
    "h": "Hitung ongkos kirim dengan jujur",
    "p": [
      "Masukkan bahan bakar, waktu pengantar, perawatan motor, dan kemasan tambahan. Ongkos kirim bisa dibuat per zona agar mudah diingat. Kalau ingin menggratiskan, tentukan nilai belanja minimum supaya biayanya tertutup."
    ],
    "baca": [
      "/artikel/daftar-harga-mudah-dibaca",
      "Cara membuat daftar harga yang mudah dibaca"
    ]
  },
  {
    "h": "Jaga suhu dan waktu",
    "p": [
      "Organisasi Kesehatan Dunia menyarankan makanan matang tidak dibiarkan pada suhu ruang lebih dari dua jam. Makanan yang disajikan panas sebaiknya dijaga tetap di atas 60 derajat Celsius, sedangkan yang perlu dingin disimpan di bawah 5 derajat Celsius.",
      "Praktisnya, masak mendekati jam antar, jangan menumpuk pesanan terlalu lama, dan gunakan tas penjaga suhu. Kuah dipisah dari isian agar tekstur tidak rusak. Pisahkan juga makanan panas dari minuman dingin."
    ],
    "iklan": [
      "Terima pesanan tanpa bolak-balik menjawab menu",
      "Website dengan menu, harga, area antar, dan tombol pesan lewat WhatsApp membantu pelanggan memesan lebih rapi. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Catat pesanan dengan format yang sama",
    "p": [
      "Minta nama, alamat lengkap dengan patokan, pesanan, catatan khusus, cara bayar, dan jam yang diinginkan. Ulangi total harga sebelum memasak. Alamat yang hanya berbunyi \"rumah cat hijau\" akan membuat pengantar berputar-putar."
    ],
    "example": "Nama: Sari. Alamat: Jalan Melati 4, sebelah mushala. Pesanan: 2 porsi, level 3, kuah dipisah. Bayar: tunai, siapkan kembalian 100 ribu.",
    "baca": [
      "/artikel/terima-pesanan-lewat-whatsapp",
      "Cara mengatur pesanan WhatsApp"
    ]
  },
  {
    "h": "Evaluasi setelah dua minggu",
    "p": [
      "Periksa daerah mana yang paling sering memesan, jam mana yang paling padat, serta keluhan yang berulang. Dari catatan itu Anda bisa memutuskan perlu menambah pengantar, mengubah area, atau bergabung dengan aplikasi pesan antar dengan memperhitungkan potongannya."
    ],
    "sumber": [
      [
        "https://www.who.int/activities/promoting-safe-food-handling",
        "WHO: Promoting safe food handling"
      ]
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
      intro={"Pesanan antar bisa menambah penjualan tanpa menambah meja. Syaratnya, makanan tiba dalam keadaan layak dan tidak membuat Anda nombok."}
      cover={{ src: '/images/artikel/pesan-antar.webp', alt: "Pengendara motor membawa keranjang barang di jalan kota" }}
      credit="Foto oleh Prabu Panji di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
