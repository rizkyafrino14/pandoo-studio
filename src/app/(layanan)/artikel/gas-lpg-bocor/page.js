import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/gas-lpg-bocor';
const title = "Tercium Bau Gas di Dapur? Jangan Nyalakan Apa Pun, Lakukan Ini";
const description =
  "Langkah darurat saat tercium bau gas LPG di rumah, cara memeriksa regulator dan selang, serta kebiasaan aman memasak.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "LPG diberi bau tajam supaya kebocoran bisa dikenali. Gas ini lebih berat daripada udara, sehingga cenderung berkumpul di dekat lantai dan dapat menyala hanya oleh percikan kecil.",
      "Langkah daruratnya pendek. Baca sekarang, selagi tidak ada apa-apa."
    ]
  },
  {
    "h": "Kalau tercium sekarang",
    "p": [
      "Jangan menyalakan korek, kompor, rokok, atau sakelar listrik, dan jangan mematikan sakelar yang sedang menyala. Buka pintu dan jendela. Kalau bisa dilakukan dengan aman, lepaskan regulator dan bawa tabung ke tempat terbuka.",
      "Keluarkan semua orang dan hewan. Kalau baunya kuat atau terdengar desis keras, tinggalkan semuanya, menjauh, lalu telepon 112 atau pemadam kebakaran dari luar."
    ]
  },
  {
    "h": "Jangan kembali terlalu cepat",
    "p": [
      "Tunggu sampai bau benar-benar hilang. Bila ada yang pusing, mual, atau lemas, bawa ke udara segar dan cari pertolongan medis.",
      "Jangan mencoba menambal tabung atau selang yang bocor. Tabung yang bermasalah dikembalikan ke agen atau pangkalan."
    ]
  },
  {
    "h": "Periksa secara rutin",
    "p": [
      "Lihat selang dari ujung ke ujung: retak, kaku, atau tergigit tikus berarti ganti. Pastikan regulator terkunci rapat dan karet di katup tabung ada serta tidak pecah. Pilih selang dan regulator ber-SNI.",
      "Untuk mencari kebocoran pada sambungan, oleskan air sabun dan lihat apakah muncul gelembung. Jangan pernah mengujinya dengan api."
    ],
    "example": "Setiap ganti tabung: cek karet katup, pasang regulator, oles air sabun di sambungan, tunggu setengah menit. Tidak ada gelembung, baru masak.",
    "iklan": [
      "Agen gas atau toko alat dapur Anda bisa dicari?",
      "Pelanggan yang butuh tabung atau regulator hari ini mencari lewat ponsel. Pandoo Studio membuat website dengan tombol pesan ke WhatsApp."
    ]
  },
  {
    "h": "Tata dapurnya",
    "p": [
      "Letakkan tabung berdiri, di tempat yang berventilasi, jauh dari sumber panas. Beri jarak antara kompor dan bahan yang mudah terbakar seperti tirai dan kardus.",
      "Untuk warung makan, pastikan jalur keluar tidak terhalang tabung cadangan, dan sediakan alat pemadam api ringan yang karyawan tahu cara memakainya."
    ]
  },
  {
    "h": "Kebiasaan saat memasak",
    "p": [
      "Jangan tinggalkan masakan di atas api. Bila api padam tertiup angin atau tersiram kuah, putar kenop ke posisi mati, buka jendela, dan tunggu sebelum menyalakan lagi.",
      "Ajarkan langkah darurat tadi kepada semua yang memakai dapur, termasuk anak yang sudah cukup besar. Pada saat kejadian, tidak akan ada waktu untuk membaca."
    ],
    "baca": [
      "/artikel/tagihan-listrik-membengkak",
      "Mencari penyebab tagihan listrik naik"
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
      intro={"Bau itu samar saat Anda masuk dapur. Refleks pertama adalah menyalakan lampu untuk melihat. Justru itu yang tidak boleh."}
      cover={{ src: '/images/artikel/gas-bocor.webp', alt: "Kompor gas" }}
      credit="Foto oleh KWON JUNHO di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
