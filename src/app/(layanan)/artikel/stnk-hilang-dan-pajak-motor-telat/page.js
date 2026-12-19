import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/stnk-hilang-dan-pajak-motor-telat';
const title = "STNK Motor Hilang atau Pajak Terlambat? Ini Urutan Urusnya di Samsat tanpa Calo";
const description =
  "Panduan mengurus STNK hilang dan pajak motor telat: dokumen wajib, syarat bila masih kredit atau belum balik nama, biaya resmi PNBP, dan alur di Samsat.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Banyak pengendara menunda mengurus STNK hilang atau pajak motor yang telat karena membayangkan antrean rumit dan harus lewat perantara. Akibatnya motor dipakai dengan rasa was-was setiap kali ada pemeriksaan di jalan.",
      "Padahal kalau berkasnya disiapkan sejak rumah, pengurusannya di Samsat induk bisa diselesaikan sendiri dengan biaya resmi yang jelas."
    ]
  },
  {
    "h": "Kalau hanya pajak telat dan STNK masih ada",
    "p": [
      "Jika STNK dan BPKB lengkap dan hanya terlambat bayar pajak tahunan, cek tagihan lebih dulu lewat aplikasi SIGNAL atau layanan e-Samsat daerah Anda. Bila terlambat di bawah batas tertentu dan belum masuk pajak 5 tahunan, pembayaran sering kali bisa dilakukan di Samsat keliling atau gerai Samsat.",
      "Bawa KTP asli sesuai nama di STNK, STNK asli, serta uang untuk pokok pajak dan denda keterlambatannya."
    ]
  },
  {
    "h": "Dokumen wajib jika STNK hilang",
    "p": [
      "Pengurusan STNK hilang hanya bisa dilakukan di kantor Samsat induk tempat kendaraan terdaftar. Langkah pertamanya justru ke Polsek atau Polres terdekat untuk membuat Surat Keterangan Tanda Lapor Kehilangan (SKTLK).",
      "Setelah itu siapkan KTP asli + fotokopi, BPKB asli + fotokopi, surat pernyataan kehilangan STNK bermeterai Rp 10.000, dan bawa motornya langsung untuk cek fisik."
    ],
    "list": [
      "Jika motor masih kredit/leasing: minta surat pengantar resmi dari leasing dan fotokopi BPKB yang sudah dilegalisir.",
      "Jika belum balik nama (masih atas nama pemilik lama): siapkan fotokopi KTP pemilik lama dan surat kuasa bermeterai Rp 10.000 — atau sekalian proses balik nama."
    ],
    "example": "Biaya resmi penerbitan STNK baru (duplikat) adalah Rp 100.000 untuk sepeda motor (roda 2/3) dan Rp 200.000 untuk mobil, di luar tunggakan pajak jika ada."
  },
  {
    "h": "Urutan proses di kantor Samsat",
    "p": [
      "Datanglah pagi hari agar antrean cek fisik belum panjang. Bawa motor ke area cek fisik untuk gesek nomor rangka dan nomor mesin, lalu legalisir hasilnya.",
      "Lanjutkan ke loket pendaftaran STNK hilang, isi formulir, urus cek blokir kendaraan, bayar di kasir resmi, lalu tunggu panggilan di loket penyerahan STNK baru."
    ],
    "iklan": [
      "Kendaraan operasional beres, pengantaran pun lancar",
      "Untuk usaha katering, laundry, atau toko yang mengandalkan kurir sendiri, website yang mencantumkan zona antar membantu pesanan lebih tertib. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Simpan salinan dokumen di rumah",
    "p": [
      "Begitu STNK baru terbit, foto bagian depan dan lembar pajaknya lalu simpan di ponsel dan cadangan cloud. Foto itu sangat membantu saat harus membuat laporan kehilangan atau mengisi data kendaraan suatu hari nanti."
    ],
    "baca": [
      "/artikel/ktp-hilang",
      "Urutan mengurus dompet dan KTP hilang agar tidak bolak-balik"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-20"
      intro={"Mengurus STNK hilang di Samsat tidak seribet rumornya, asalkan surat kehilangan polisi dan berkas BPKB sudah lengkap dari rumah."}
      cover={{ src: '/images/artikel/stnk-motor.webp', alt: "Sepeda motor terparkir rapi di pinggir jalan" }}
      credit="Foto oleh Simson Petrol simson_petrol (CC0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
