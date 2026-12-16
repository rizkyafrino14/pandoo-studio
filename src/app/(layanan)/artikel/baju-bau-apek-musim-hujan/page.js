import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/baju-bau-apek-musim-hujan';
const title = "Jemuran Tiga Hari Tak Kering dan Baju Bau Apek: Cara Mengatasinya";
const description =
  "Cara mengeringkan baju di musim hujan dan menghilangkan bau apek: peras, sirkulasi udara, urutan mencuci, dan menyimpan pakaian.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bau apek muncul ketika kain basah terlalu lama sehingga bakteri dan jamur sempat tumbuh. Jadi musuhnya bukan hanya hujan, melainkan waktu. Semua cara di bawah bertujuan memperpendek waktu basah itu."
    ]
  },
  {
    "h": "Cuci lebih sedikit, lebih sering",
    "p": [
      "Gunungan cucian seminggu tidak akan muat di jemuran dalam. Cuci dalam porsi kecil yang bisa digantung dengan longgar.",
      "Jangan biarkan cucian selesai mendekam di mesin atau ember. Angkat dan gantung segera. Pakai deterjen secukupnya, karena sisa deterjen ikut menahan bau."
    ]
  },
  {
    "h": "Buang air sebanyak mungkin",
    "p": [
      "Putaran pengering mesin cuci satu kali lagi menghemat berjam-jam. Untuk baju yang dicuci tangan, gulung dalam handuk kering lalu tekan sebelum digantung."
    ],
    "example": "Kaus: peras, gulung dalam handuk 2 menit, gantung dengan hanger di depan kipas. Sering kering dalam semalam."
  },
  {
    "h": "Udara yang bergerak",
    "p": [
      "Gantung dengan jarak, celana jin dan handuk di bagian luar, baju tipis di tengah. Arahkan kipas angin ke jemuran dan buka jendela bila memungkinkan.",
      "Hindari menjemur di kamar tidur yang tertutup karena kelembapannya naik dan dinding bisa berjamur. Jangan menaruh baju di atas kompor atau menutupi alat pemanas dengan kain."
    ],
    "iklan": [
      "Punya laundry? Ini musim Anda",
      "Musim hujan membuat orang mencari laundry antar jemput. Website dengan daftar harga dan area layanan memudahkan mereka memilih Anda. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Kalau sudah terlanjur bau",
    "p": [
      "Cuci ulang dan keringkan dengan cepat. Sebagian orang merendam dulu dalam air dengan sedikit cuka putih, tetapi cek label pakaian dan jangan pernah mencampur cuka dengan pemutih karena menghasilkan gas berbahaya.",
      "Setrika setelah baju hampir kering membantu, tetapi menyetrika baju yang masih apek hanya memanaskan baunya."
    ]
  },
  {
    "h": "Simpan dalam keadaan kering",
    "p": [
      "Baju yang terasa kering di luar bisa masih lembap di kerah dan saku. Angin-anginkan sebentar sebelum masuk lemari.",
      "Jangan menjejalkan lemari sampai penuh, buka pintunya sesekali, dan pakai penyerap lembap. Bila melihat bintik jamur pada dinding lemari, keluarkan isinya dan bereskan sumber lembapnya."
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
      intro={"Seragam dicuci Senin. Sekarang Rabu, masih lembap, dan baunya seperti gudang."}
      cover={{ src: '/images/artikel/baju-apek.webp', alt: "Kain putih dan biru tergantung di jemuran" }}
      credit="Foto oleh Daeva miles di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
