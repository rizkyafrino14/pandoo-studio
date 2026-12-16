import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/tagihan-listrik-membengkak';
const title = "Tagihan Listrik Tiba-Tiba Membengkak? Cari Dulu Penyebabnya di Rumah";
const description =
  "Cara mencari penyebab tagihan listrik naik: baca meteran, cek alat pemanas dan pendingin, dan kenali tanda instalasi bermasalah.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Sebelum menyalahkan meteran, ada beberapa pemeriksaan yang bisa dilakukan sendiri dalam satu malam. Sering kali penyebabnya adalah satu alat yang bekerja jauh lebih lama daripada yang kita kira."
    ]
  },
  {
    "h": "Ukur dulu",
    "p": [
      "Catat angka kWh di meteran pada jam yang sama selama tiga hari. Sekarang Anda punya pemakaian harian, dan setiap perubahan yang Anda lakukan bisa diuji.",
      "Perkiraan untuk satu alat juga mudah: daya dalam watt dikali jam pakai, dibagi seribu, hasilnya kWh."
    ],
    "example": "AC 750 watt menyala 10 jam = sekitar 7,5 kWh per hari bila bekerja penuh. Dengan tarif Rp 1.500/kWh, kira-kira Rp 11.000 sehari."
  },
  {
    "h": "Periksa tersangka utama",
    "p": [
      "Alat yang memanaskan atau mendinginkan biasanya paling boros: AC, pemanas air, setrika, penanak nasi yang dibiarkan menghangatkan seharian, dan kulkas tua.",
      "Cek karet pintu kulkas, bersihkan filter AC, dan lihat apakah pompa air menyala padahal tidak ada keran terbuka. Pompa yang hidup-mati sendiri sering menandakan pipa bocor."
    ]
  },
  {
    "h": "Kebiasaan yang layak diubah",
    "p": [
      "Setrika sekaligus banyak, cabut penghangat nasi setelah makan malam, setel AC pada suhu sedang, dan ganti lampu yang paling lama menyala dengan LED.",
      "Ubah dua atau tiga hal saja, lalu baca meteran lagi minggu depan. Angka yang turun jauh lebih memotivasi daripada daftar nasihat."
    ],
    "iklan": [
      "Usaha rumahan Anda layak terlihat profesional",
      "Kalau listrik di rumah juga menghidupi usaha, bantu usahanya menghasilkan lebih. Pandoo Studio membuat website untuk usaha kecil."
    ]
  },
  {
    "h": "Kapan memanggil teknisi",
    "p": [
      "Stopkontak yang hangat, bau terbakar, MCB yang sering turun, atau rasa kesemutan saat menyentuh alat bukan urusan penghematan. Matikan dan panggil teknisi.",
      "Kalau pemakaian tetap tidak masuk akal setelah semua diperiksa, ajukan pengecekan lewat PLN Mobile atau telepon 123. Jangan membuka atau mengutak-atik meteran sendiri."
    ],
    "baca": [
      "/artikel/listrik-padam-saat-jualan",
      "Rencana cadangan saat listrik padam"
    ]
  },
  {
    "h": "Cek daya siaga",
    "p": [
      "Sebagian alat tetap memakai listrik ketika tampak mati: televisi, dekoder, pengeras suara, dan pengisi daya yang dibiarkan tercolok. Satu per satu kecil, tetapi mereka bekerja dua puluh empat jam.",
      "Ujinya mudah. Matikan semua alat yang biasanya Anda anggap mati, lalu lihat apakah meteran masih bergerak cukup cepat. Stopkontak dengan sakelar membuat kelompok alat ini mudah diputus sebelum tidur."
    ]
  },
  {
    "h": "Untuk kontrakan dan kos",
    "p": [
      "Kalau meterannya dipakai bersama, lonjakan bisa datang dari kamar atau pintu lain. Catat angka meteran bersama penghuni lain dan sepakati cara membagi tagihannya.",
      "Saat baru pindah, foto angka meteran pada hari pertama dan tanyakan kepada pemilik apakah ada tunggakan. Dua menit itu dapat menghindarkan Anda dari membayar pemakaian orang sebelumnya."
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
      intro={"Rasanya tidak ada yang berubah di rumah. Tidak beli alat baru, tidak ada tamu menginap. Tetapi tokennya habis seminggu lebih cepat."}
      cover={{ src: '/images/artikel/tagihan-listrik.webp', alt: "Deretan meteran listrik" }}
      credit="Foto oleh Jon Moore di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
