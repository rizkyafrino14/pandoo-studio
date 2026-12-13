import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/apa-itu-ai-dan-contohnya';
const title = "Apa Itu AI yang Lagi Ramai Dibicarakan? Ini Contoh dan Manfaatnya";
const description =
  "Penjelasan sederhana tentang kecerdasan buatan, contoh seperti ChatGPT, Gemini, Claude, dan Copilot, manfaat, serta batasannya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Beberapa tahun lalu, meminta komputer menuliskan surat izin atau membuat gambar poster terdengar seperti adegan film. Sekarang hal itu bisa dilakukan dari ponsel, sering kali sambil menunggu antrean. Cukup ketik permintaan dengan bahasa sehari-hari, dan dalam hitungan detik hasilnya muncul di layar.",
      "Teknologi di balik kemudahan itu disebut AI atau kecerdasan buatan. Istilahnya terdengar di mana-mana, dari obrolan di sekolah sampai rapat kantor. Sebagian orang menyambutnya dengan antusias, sebagian lain khawatir. Agar tidak terbawa arus, ada baiknya memahami dulu apa yang sebenarnya dikerjakan teknologi ini."
    ]
  },
  {
    "h": "Apa sebenarnya AI itu",
    "p": [
      "Secara sederhana, AI adalah program komputer yang dilatih dengan data dalam jumlah sangat besar sehingga mampu mengerjakan hal yang biasanya membutuhkan penalaran manusia. Contohnya memahami maksud sebuah kalimat, mengenali wajah di foto, atau memperkirakan kata yang paling masuk akal untuk melanjutkan sebuah paragraf.",
      "Yang belakangan ramai adalah AI generatif. Disebut generatif karena ia menghasilkan sesuatu yang baru, bukan hanya memilih dari daftar jawaban yang sudah disiapkan. Ia bisa menyusun tulisan, membuat gambar, meniru suara, hingga menulis kode program.",
      "Meski jawabannya terasa seperti berbicara dengan orang, AI tidak memahami dunia seperti manusia. Ia bekerja dengan mengenali pola dari data latihannya. Itu sebabnya jawabannya bisa sangat lancar, tetapi sesekali keliru tanpa terlihat ragu sedikit pun."
    ]
  },
  {
    "h": "Nama-nama yang sering disebut",
    "p": [
      "Di kalangan pengguna umum, beberapa nama paling sering muncul. ChatGPT buatan OpenAI dikenal sebagai teman tanya jawab dan penyusun tulisan. Gemini dari Google terhubung dengan berbagai layanan Google yang sudah akrab di ponsel Android. Claude buatan Anthropic kerap dipakai untuk menulis, merangkum dokumen panjang, dan membantu pemrograman. Sementara itu, Copilot dari Microsoft hadir untuk menemani pekerjaan di aplikasi perkantoran.",
      "Tanpa disadari, banyak orang sebenarnya sudah lama memakai AI. Rekomendasi video yang terasa pas, penerjemah otomatis, filter kamera yang merapikan foto, sampai aplikasi peta yang memperkirakan kemacetan, semuanya memanfaatkan teknologi serupa di balik layar."
    ]
  },
  {
    "h": "Dari menjawab menjadi mengerjakan",
    "p": [
      "Perkembangan yang sedang dikejar banyak perusahaan adalah agen AI. Kalau asisten biasa menunggu pertanyaan lalu menjawab, agen AI dirancang untuk menjalankan beberapa langkah berurutan. Misalnya mencari informasi, membandingkannya, lalu menyusun hasilnya menjadi laporan.",
      "Kemampuan ini menjanjikan penghematan waktu, tetapi juga menuntut kehati-hatian. Semakin banyak akses yang diberikan kepada sebuah agen, semakin besar pula akibatnya bila ia salah langkah. Izin untuk mengirim pesan, mengubah data, atau membayar sebaiknya tetap melewati persetujuan manusia."
    ]
  },
  {
    "h": "Manfaat yang bisa dirasakan",
    "p": [
      "Bagi pelajar, AI bisa menjadi tempat bertanya yang sabar. Materi yang sulit dapat diminta dijelaskan ulang dengan contoh yang lebih dekat, berkali-kali tanpa rasa sungkan. Namun menyalin jawaban mentah-mentah justru membuat pemahaman tidak terbentuk.",
      "Bagi pekerja, pekerjaan seperti merangkum dokumen tebal atau membuat draf surat menjadi jauh lebih cepat. Waktu yang tersisa bisa dipakai untuk memeriksa isi dan mengambil keputusan.",
      "Bagi pemilik usaha kecil, AI dapat membantu menyusun deskripsi produk, mencari ide promosi, atau menerjemahkan pesan dari pembeli asing. Pekerjaan yang dulu ditunda karena merasa tidak pandai menulis kini lebih mudah dimulai."
    ],
    "iklan": [
      "Usaha Anda sudah bisa ditemukan di internet?",
      "Pandoo Studio membuat website untuk UMKM, dari profil usaha, katalog produk, sampai tombol pesan lewat WhatsApp."
    ]
  },
  {
    "h": "Batas yang perlu diingat",
    "p": [
      "Kelemahan yang paling sering menjebak adalah jawaban yang keliru tetapi meyakinkan. AI bisa menyebut angka, nama, atau kutipan yang ternyata tidak pernah ada. Untuk urusan penting seperti kesehatan, hukum, dan uang, jawabannya perlu dibandingkan dengan sumber resmi atau ditanyakan kepada ahlinya.",
      "Soal privasi juga tidak boleh diabaikan. Kata sandi, nomor kependudukan, data pelanggan, dan rahasia usaha sebaiknya tidak dimasukkan ke dalam percakapan. Anggap saja apa yang diketik bisa tersimpan, sehingga yang dibagikan hanya hal yang aman untuk diketahui pihak lain.",
      "Kemampuan meniru suara dan wajah pun membawa risiko baru berupa penipuan yang makin sulit dikenali. Masyarakat perlu terbiasa memeriksa sebelum percaya."
    ],
    "baca": [
      "/artikel/waspada-penipuan-suara-ai",
      "Waspada penipuan dengan suara tiruan AI"
    ]
  },
  {
    "h": "Sebuah contoh dalam sehari",
    "p": [
      "Bayangkan seorang siswa SMK yang sedang menyiapkan tugas presentasi. Pagi hari ia meminta AI menjelaskan istilah yang belum dipahami dengan contoh sederhana. Siangnya ia meminta saran urutan slide. Malamnya ia berlatih menjawab pertanyaan, dengan AI berperan sebagai penanya.",
      "Dalam contoh itu, AI tidak mengerjakan tugasnya dari awal sampai akhir. Siswa tersebut tetap memilih materi, memeriksa kebenarannya, dan berbicara di depan kelas. Bantuan seperti ini membuat belajar lebih terarah tanpa menghilangkan proses berpikir.",
      "Hal serupa bisa terjadi di rumah. Seorang ibu yang menerima pesanan kue dapat meminta AI menyusun daftar belanja dari jumlah pesanan, lalu memeriksanya sendiri berdasarkan resep yang biasa dipakai."
    ]
  },
  {
    "h": "Kekhawatiran soal pekerjaan",
    "p": [
      "Pertanyaan yang paling sering muncul adalah apakah AI akan mengambil pekerjaan manusia. Belum ada yang bisa menjawabnya dengan pasti. Yang sudah terasa, sejumlah tugas rutin seperti membuat draf dan merangkum kini bisa dikerjakan jauh lebih cepat.",
      "Bagi pekerja, pilihan yang masuk akal adalah mempelajari cara memakainya sambil terus mengasah kemampuan yang sulit ditiru: memahami orang, mengambil keputusan, bekerja dengan tangan, dan bertanggung jawab atas hasil. Orang yang tahu kapan harus memakai AI dan kapan tidak akan punya bekal lebih baik."
    ]
  },
  {
    "h": "Mulai dari mana",
    "p": [
      "Bagi yang baru ingin mencoba, mulailah dari satu kebutuhan nyata, bukan sekadar ingin tahu fiturnya. Contohnya, minta AI menyusun jadwal belajar seminggu atau merapikan pesan untuk pelanggan. Jelaskan siapa pembacanya, seberapa panjang hasil yang diinginkan, dan gaya bahasanya.",
      "Kalau hasil pertama belum pas, jangan buru-buru menyerah. Beri tahu bagian mana yang kurang, lalu minta diperbaiki. Cara bertanya yang jelas biasanya lebih menentukan daripada aplikasi mana yang dipilih.",
      "Pada akhirnya, AI adalah alat bantu. Ia mempercepat pekerjaan, tetapi tanggung jawab atas hasilnya tetap ada pada orang yang memakainya."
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
      intro={"Dari menulis pesan sampai membuat gambar, AI kini ada di ponsel banyak orang. Apa sebenarnya teknologi ini dan untuk apa dipakai?"}
      cover={{ src: '/images/artikel/apa-itu-ai.webp', alt: "Ponsel menampilkan halaman aplikasi ChatGPT" }}
      credit="Foto oleh Zulfugar Karimov di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
