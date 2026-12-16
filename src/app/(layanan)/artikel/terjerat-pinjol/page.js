import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/terjerat-pinjol';
const title = "Terlanjur Terjerat Pinjol? Ini Langkah Keluar yang Bisa Dimulai Hari Ini";
const description =
  "Langkah bila terjerat pinjaman online: hentikan gali lubang, cek legalitas di OJK, susun daftar utang, dan laporkan teror penagihan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Kalau ini terdengar seperti keadaan Anda, Anda tidak sendirian dan ini bisa diurai. Prosesnya tidak cepat, tetapi langkah pertamanya bisa dilakukan hari ini."
    ]
  },
  {
    "h": "Berhenti meminjam untuk membayar",
    "p": [
      "Ini langkah yang paling berat dan paling penting. Setiap pinjaman baru untuk menutup yang lama menambah bunga dan biaya di atas utang yang sama.",
      "Waspadai juga orang yang menawarkan jasa menghapus utang atau membersihkan nama dengan bayaran di muka. Itu pola penipuan yang menyasar orang yang sedang panik."
    ]
  },
  {
    "h": "Tulis semuanya",
    "p": [
      "Buat satu daftar: nama aplikasi, sisa pokok, bunga atau denda, dan tanggal jatuh tempo. Melihat angka utuhnya memang menakutkan, tetapi rencana tidak bisa dibuat tanpanya.",
      "Setelah itu, cek setiap pemberi pinjaman di kanal resmi OJK: situs ojk.go.id, telepon 157, atau WhatsApp resmi OJK."
    ],
    "example": "A: sisa 1,8 juta, jatuh tempo tgl 5. B: sisa 900 ribu, tgl 12. C: sisa 2,4 juta, tgl 20. Kemampuan bayar saya: 800 ribu per bulan."
  },
  {
    "h": "Ajukan keringanan",
    "p": [
      "Kepada pemberi pinjaman yang berizin, hubungi lebih dulu sebelum menunggak makin lama. Sampaikan kemampuan bayar Anda yang sebenarnya dan minta restrukturisasi atau cicilan, lalu minta kesepakatannya tertulis.",
      "Ceritakan juga kepada satu orang yang Anda percaya. Mengurus ini sendirian dan sembunyi-sembunyi membuatnya jauh lebih berat."
    ],
    "iklan": [
      "Penghasilan tambahan yang dimulai pelan-pelan",
      "Kalau Anda punya jasa atau dagangan, satu halaman sederhana bisa membantu pembeli menemukan Anda. Pandoo Studio melayani usaha kecil."
    ]
  },
  {
    "h": "Kalau diteror",
    "p": [
      "Penagihan dengan ancaman, penyebaran data, atau menghubungi orang di kontak Anda untuk mempermalukan tidak dibenarkan. Simpan tangkapan layar, rekaman, dan nomor pengirimnya.",
      "Laporkan ke OJK di 157, dan untuk pinjol ilegal ke Satgas PASTI. Bila ada ancaman kekerasan atau pemerasan, lapor ke polisi. Untuk pendampingan hukum, LBH di kota Anda bisa menjadi tempat bertanya."
    ],
    "baca": [
      "/artikel/gaji-habis-sebelum-akhir-bulan",
      "Cara mengatur gaji agar cukup sampai akhir bulan"
    ]
  },
  {
    "h": "Susun urutan membayar",
    "p": [
      "Dahulukan kebutuhan agar hidup dan kerja tetap berjalan: makan, tempat tinggal, obat, dan transportasi. Rencana cicilan yang menghabiskan uang makan tidak akan bertahan sampai bulan kedua.",
      "Dari sisa yang ada, tentukan urutan bersama pemberi pinjaman yang berizin, biasanya dengan memperhatikan bunga, denda, dan tenggat. Catat setiap pembayaran dan simpan buktinya sampai ada keterangan lunas tertulis."
    ]
  },
  {
    "h": "Jaga diri Anda juga",
    "p": [
      "Utang yang menekan mengganggu tidur, pekerjaan, dan hubungan di rumah. Merasa malu atau takut dalam keadaan ini sangat manusiawi, dan itu tidak membuat Anda orang yang gagal.",
      "Jangan memikulnya sendirian. Bicaralah dengan keluarga, sahabat, atau tokoh yang Anda percaya. Kalau beban itu mulai terasa lebih besar daripada yang sanggup Anda tahan, dokter di Puskesmas atau psikolog dapat membantu."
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
      intro={"Awalnya hanya satu juta untuk menutup sewa. Enam bulan kemudian ada empat aplikasi, dan yang keempat dipakai untuk membayar yang ketiga."}
      cover={{ src: '/images/artikel/terjerat-pinjol.webp', alt: "Seseorang duduk di sofa sambil memegangi kepala" }}
      credit="Foto oleh Nik Shuliahin di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
