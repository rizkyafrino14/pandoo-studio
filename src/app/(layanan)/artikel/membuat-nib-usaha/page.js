import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/membuat-nib-usaha';
const title = "Usaha Kecil Perlu NIB? Ini Gunanya dan Cara Mengurusnya Sendiri";
const description =
  "Penjelasan Nomor Induk Berusaha untuk UMKM: kegunaan, yang perlu disiapkan, pendaftaran lewat OSS, dan izin lain yang mungkin dibutuhkan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "NIB atau Nomor Induk Berusaha adalah identitas resmi pelaku usaha yang diterbitkan melalui sistem OSS milik pemerintah. Usaha perorangan yang sangat kecil pun bisa memilikinya.",
      "Mengurusnya sering lebih sederhana daripada yang dibayangkan, dan bisa dikerjakan sendiri."
    ]
  },
  {
    "h": "Apa gunanya",
    "p": [
      "NIB sering diminta saat mengajukan pembiayaan, mengikuti program pemerintah, mendaftar sebagai pemasok, atau mengurus sertifikasi. Ia juga memberi dasar untuk menunjukkan bahwa usaha Anda terdaftar.",
      "NIB bukan jaminan mendapat bantuan atau pinjaman. Anggap ia sebagai pintu yang perlu terbuka lebih dulu."
    ]
  },
  {
    "h": "Siapkan sebelum membuka situsnya",
    "p": [
      "Untuk usaha perorangan, siapkan KTP, nomor ponsel dan email yang aktif, serta NPWP bila diminta. Lalu tulis data usaha: nama, alamat, kegiatan, perkiraan modal, dan jumlah tenaga kerja.",
      "Yang paling sering membingungkan adalah memilih kode KBLI, yaitu klasifikasi bidang usaha. Cari dengan kata kunci kegiatan Anda dan baca uraiannya sebelum memilih."
    ],
    "example": "Sebelum mulai, tulis: “Membuat dan menjual kue basah dari rumah, dikerjakan 2 orang, modal peralatan sekitar Rp 7 juta.” Kalimat itu memudahkan mencari KBLI."
  },
  {
    "h": "Daftar lewat kanal resmi",
    "p": [
      "Alamat resminya adalah oss.go.id. Buat akun, isi data diri dan data usaha, baca pernyataannya, lalu ajukan. Untuk usaha berisiko rendah, NIB umumnya dapat terbit tanpa proses panjang.",
      "Kalau bingung, datang ke Dinas Penanaman Modal dan PTSP di daerah Anda. Mereka melayani pendampingan."
    ],
    "iklan": [
      "Usaha sudah resmi, tampilannya juga",
      "Website dengan nama usaha, alamat, dan kontak yang jelas melengkapi legalitas Anda di mata pelanggan. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Jangan bayar calo",
    "p": [
      "Penerbitan NIB melalui OSS tidak dipungut biaya. Waspadai situs tiruan dan orang yang meminta transfer untuk mempercepatnya.",
      "Akun OSS sebaiknya terdaftar atas email dan nomor Anda sendiri. Kalau dibantu orang lain, dampingi dan ganti kata sandinya setelah selesai."
    ]
  },
  {
    "h": "NIB bukan satu-satunya",
    "p": [
      "Bergantung pada produknya, mungkin ada kewajiban lain: izin edar pangan seperti SPP-IRT atau BPOM, sertifikat halal, atau izin lingkungan dan bangunan. Ada pula urusan pajak yang perlu dipahami.",
      "Aturan dapat berubah, jadi cek di situs resmi atau dinas terkait sebelum mencetak klaim apa pun di kemasan."
    ],
    "baca": [
      "/artikel/pinjam-modal-kur",
      "Yang perlu dihitung sebelum meminjam modal usaha"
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
      intro={"Banyak pemilik warung baru mendengar singkatan itu ketika bank, marketplace, atau panitia bazar memintanya."}
      cover={{ src: '/images/artikel/nib-usaha.webp', alt: "Seseorang mengetik di laptop" }}
      credit="Foto oleh Kelly Sikkema di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
