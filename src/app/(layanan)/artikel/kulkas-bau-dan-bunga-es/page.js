import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/kulkas-bau-dan-bunga-es';
const title = "Kulkas Berbau dan Bunga Es Menumpuk? Cara Membersihkan yang Aman tanpa Merusak Pipa";
const description =
  "Cara mencairkan bunga es kulkas dengan aman (jangan dicongkel benda tajam), menghilangkan bau tidak sedap, menata isi kulkas, dan mengecek karet pintu.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bunga es yang menumpuk tebal di freezer membuat ruang simpan menyempit, pintu susah ditutup rapat, dan kulkas bekerja jauh lebih boros listrik. Belum lagi bau campuran makanan yang membuat es batu ikut beraroma aneh.",
      "Membersihkannya sebenarnya cukup sebulan atau dua bulan sekali, asalkan tidak memakai cara pintas yang justru merusak kulkas."
    ]
  },
  {
    "h": "Jangan pernah mencongkel bunga es dengan pisau",
    "p": [
      "Ini kesalahan paling sering dan paling mahal akibatnya: mencongkel es dengan pisau, obeng, atau benda tajam. Dinding freezer berisi saluran pipa tipis berisi freon; satu goresan bocor saja bisa membuat kulkas mati dingin total.",
      "Cara paling aman adalah mencabut steker listrik, keluarkan seluruh isi kulkas, lalu biarkan pintu terbuka sambil menaruh lap kering atau baskom penampung air di bagian bawah."
    ],
    "example": "Untuk mempercepat pencairan tanpa benda tajam, taruh semangkuk air panas di dalam freezer yang kosong dan tutup pintu 10–15 menit, lalu ulangi sampai es lepas sendiri."
  },
  {
    "h": "Hilangkan bau tanpa bahan beraroma menyengat",
    "p": [
      "Setelah es cair, lap bagian dalam dengan air hangat dicampur sedikit sabun cuci piring lembut atau larutan soda kue (baking soda), lalu keringkan seluruh permukaan sebelum kulkas dinyalakan kembali.",
      "Hindari cairan pembersih beraroma tajam karena baunya mudah terserap makanan. Untuk menjaga aroma tetap netral sehari-hari, taruh semangkuk kecil soda kue terbuka atau bubuk kopi kering di sudut rak."
    ]
  },
  {
    "h": "Tata isi kulkas agar udara dingin berputar",
    "p": [
      "Kulkas yang diisi terlalu padat sampai menutup lubang keluarnya angin dingin di bagian belakang membuat suhu tidak merata: bagian depan hangat, bagian belakang membeku.",
      "Simpan bahan berbau tajam (ikan, bawang kupas, terasi, sambal) dalam wadah tertutup rapat, dan beri jarak antarwadah supaya udara dingin mengalir lancar."
    ],
    "iklan": [
      "Usaha makanan rapi dari dapur sampai ke halaman online",
      "Untuk katering atau jualan kue rumahan, website dengan daftar menu dan cara pesan yang jelas membuat dapur lebih tenang menyiapkan pesanan. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Periksa karet pintu (gasket) dengan selembar kertas",
    "p": [
      "Bunga es yang cepat sekali tumbuh kembali sering menandakan pintu kulkas tidak menutup rapat sehingga udara lembap dari luar terus masuk.",
      "Tes sederhana: jepit selembar kertas di pintu kulkas lalu tutup. Jika kertas bisa ditarik keluar dengan sangat mudah tanpa tahanan, berarti karet pintu kotor, mengeras, atau perlu diganti."
    ]
  },
  {
    "h": "Jangan masukkan makanan yang masih mengepul panas",
    "p": [
      "Menaruh panci atau makanan yang masih panas langsung ke kulkas menghasilkan uap air berlebih yang mempercepat bunga es sekaligus menaikkan suhu rak di sekitarnya.",
      "Tunggu sampai makanan mencapai suhu ruang dalam wadah tertutup sebelum dimasukkan ke dalam kulkas."
    ],
    "baca": [
      "/artikel/listrik-padam-saat-jualan",
      "Cara menjaga stok dingin tetap aman saat listrik padam"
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
      intro={"Membersihkan kulkas cukup dengan mencabut listrik dan membiarkan es mencair — satu tusukan pisau bisa langsung membocorkan pipa pendinginnya."}
      cover={{ src: '/images/artikel/kulkas-bau.webp', alt: "Bagian dalam kulkas yang terbuka dan tertata rapi" }}
      credit="Foto oleh Cosoleto (Public domain) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
