import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/tikus-di-rumah';
const title = "Ada Tikus di Dapur dan Plafon? Cara Mengusirnya dari Sumbernya";
const description =
  "Cara mengatasi tikus di rumah: tutup jalan masuk, hilangkan makanan, pasang perangkap dengan aman, dan waspadai leptospirosis.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Menangkap satu tikus terasa seperti kemenangan sampai minggu depan datang tikus berikutnya. Selama rumah menyediakan jalan masuk, makanan, dan tempat bersembunyi, kamar kosongnya akan terus terisi.",
      "Karena itu urutan kerjanya dimulai dari rumahnya, baru tikusnya."
    ]
  },
  {
    "h": "Cari jalan masuknya",
    "p": [
      "Periksa celah di bawah pintu, lubang pipa, saluran air, pertemuan atap dan dinding. Kotoran, bekas gigitan, dan noda gelap di sepanjang dinding menunjukkan jalur mereka.",
      "Tutup dengan semen, kawat kasa logam, atau pelat. Busa dan kayu tipis mudah digigit. Pasang saringan pada lubang pembuangan air."
    ]
  },
  {
    "h": "Tutup warung makannya",
    "p": [
      "Simpan beras, mi, dan makanan hewan dalam wadah keras yang tertutup. Buang sampah dapur setiap malam dan jangan tinggalkan piring kotor sampai pagi.",
      "Kurangi tumpukan kardus dan barang di lantai. Gudang yang rapi jauh kurang menarik."
    ],
    "example": "Rutinitas lima menit sebelum tidur: meja dilap, sampah keluar, makanan masuk wadah, mangkuk kucing diangkat."
  },
  {
    "h": "Perangkap, lalu racun paling akhir",
    "p": [
      "Perangkap yang diletakkan menempel dinding di jalur mereka sering sudah cukup. Jauhkan dari jangkauan anak dan hewan peliharaan.",
      "Racun berisiko bagi anak, hewan lain, dan dapat membuat tikus mati di dalam plafon. Untuk serangan berat, jasa pengendalian hama adalah pilihan yang lebih aman."
    ],
    "iklan": [
      "Punya jasa kebersihan atau basmi hama?",
      "Orang mencari bantuan seperti ini dengan terburu-buru lewat ponsel. Pandoo Studio membuat website yang membawa mereka langsung ke WhatsApp Anda."
    ]
  },
  {
    "h": "Bersihkan tanpa menyapu kering",
    "p": [
      "Pakai sarung tangan dan masker. Basahi kotoran dengan disinfektan sebelum diangkat dengan tisu, karena menyapu kering menerbangkan debunya.",
      "Buang dalam kantong tertutup, lalu cuci tangan dengan sabun. Makanan yang kemasannya sudah digigit ikut dibuang."
    ]
  },
  {
    "h": "Waspadai penyakit setelah banjir",
    "p": [
      "Air genangan yang tercemar kencing tikus dapat menularkan leptospirosis, terutama lewat luka di kaki. Pakai sepatu bot dan sarung tangan saat membersihkan bekas banjir.",
      "Bila setelah terkena air banjir muncul demam, nyeri otot terutama di betis, atau mata dan kulit menguning, segera ke Puskesmas atau rumah sakit dan ceritakan riwayatnya."
    ],
    "baca": [
      "/artikel/atap-rumah-bocor",
      "Penanganan sementara saat atap bocor"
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
      intro={"Pertama hanya suara di plafon. Lalu bungkus mi berlubang. Lalu, pukul dua pagi, kalian bertatapan di dekat kompor."}
      cover={{ src: '/images/artikel/tikus-rumah.webp', alt: "Tikus kecil di atas balok semen" }}
      credit="Foto oleh Kevin Yates di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
