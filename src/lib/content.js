export const values = [
  {
    title: 'Bahasa yang jelas',
    text: 'Setiap keputusan teknis kami jelaskan dalam bahasa bisnis, sehingga Anda tahu apa yang dibayar dan alasannya.',
  },
  {
    title: 'Performa dan SEO sejak awal',
    text: 'Kecepatan dan struktur pencarian dirancang bersama desainnya, bukan ditambal setelah website jadi.',
  },
  {
    title: 'Didampingi sampai bisa sendiri',
    text: 'Kami menemani dari penyusunan materi hingga serah terima, lengkap dengan panduan pengelolaan.',
  },
];

export const services = [
  {
    title: 'Desain antarmuka',
    text: 'Tampilan dirancang khusus mengikuti identitas bisnis Anda, dimulai dari layar ponsel.',
    deliverables: ['Struktur halaman', 'Desain mobile dan desktop', 'Arahan konten'],
  },
  {
    title: 'Pengembangan website',
    text: 'Dibangun ringan dan rapi agar cepat dibuka, aman, dan mudah dikembangkan.',
    deliverables: ['Halaman responsif', 'Formulir dan WhatsApp', 'Domain, hosting, SSL'],
  },
  {
    title: 'Optimasi pencarian',
    text: 'Fondasi SEO on-page agar halaman siap dirayapi dan dipahami mesin pencari.',
    deliverables: ['Judul dan meta description', 'Sitemap dan data terstruktur', 'Google Search Console'],
  },
  {
    title: 'Pendampingan',
    text: 'Setelah online, Anda tidak ditinggal. Kami bantu merawat dan membaca hasilnya.',
    deliverables: ['Panduan kelola konten', 'Garansi perbaikan', 'Perawatan bulanan (opsional)'],
  },
];

export const portfolioCategories = ['Semua', 'UMKM', 'Company Profile', 'Landing Page', 'Toko Online', 'Organisasi Nirlaba', 'Kriya & Kerajinan'];

// Studi kasus contoh/konsep. Ganti dengan proyek dan angka nyata begitu tersedia.
export const projects = [
  {
    id: 'klinik-gigi',
    tab: 'Klinik',
    packageId: 'company',
    name: 'Klinik Gigi Senyum Sehat',
    type: 'Company Profile & Integrasi Booking WhatsApp',
    categories: ['Company Profile'],
    challenge:
      'Calon pasien sulit menemukan jadwal dokter dan daftar layanan, sehingga pertanyaan yang sama berulang di chat.',
    solution:
      'Profil klinik berisi layanan, jadwal praktik, dan lokasi, dengan tombol booking yang mengisi pesan WhatsApp otomatis.',
    results: [
      'Target skor PageSpeed mobile 90+',
      'Booking cukup dari satu tombol',
      'Layanan dan jadwal terbaca dalam satu halaman',
    ],
  },
  {
    id: 'kopi-senja',
    tab: 'Kedai kopi',
    packageId: 'landing',
    name: 'Kopi Senja Nusantara',
    type: 'Landing Page Katalog Menu & Lokasi Outlet',
    categories: ['UMKM', 'Landing Page'],
    challenge:
      'Menu hanya tersebar sebagai foto di media sosial dan pelanggan sering menanyakan harga serta alamat outlet.',
    solution:
      'Satu halaman berisi katalog menu berharga, daftar outlet dengan tautan peta, dan tombol pesan via WhatsApp.',
    results: [
      'Target skor PageSpeed mobile 90+',
      'Menu dan harga bisa dibagikan lewat satu tautan',
      'Rute ke outlet terbuka langsung di peta',
    ],
  },
  {
    id: 'karya-mandiri',
    tab: 'Kontraktor',
    packageId: 'company',
    name: 'Karya Mandiri Kontraktor',
    type: 'Profil Perusahaan & Galeri Proyek',
    categories: ['Company Profile'],
    challenge:
      'Calon klien tender meminta bukti pengalaman, sementara dokumentasi proyek tercecer di banyak ponsel.',
    solution:
      'Profil perusahaan dengan galeri proyek, daftar layanan, cara kerja, dan formulir minta penawaran.',
    results: [
      'Target skor PageSpeed mobile 90+',
      'Portofolio proyek siap dikirim sebagai satu tautan',
      'Struktur halaman siap diindeks Google',
    ],
  },
  {
    id: 'anyam-rumah',
    tab: 'Toko online',
    packageId: 'toko',
    name: 'Anyam Rumah',
    type: 'Toko Online Produk Kerajinan',
    categories: ['UMKM', 'Toko Online'],
    challenge:
      'Pesanan masuk lewat chat satu per satu, sehingga harga, stok, dan ongkos kirim harus dijawab berulang.',
    solution:
      'Katalog produk berharga dengan keranjang, perhitungan ongkos kirim, dan pembayaran transfer atau QRIS.',
    results: [
      'Target skor PageSpeed mobile 90+',
      'Pelanggan memilih produk tanpa harus bertanya dulu',
      'Alur pesan tiga langkah',
    ],
  },
  {
    id: 'barbershop-rapi',
    tab: 'Barbershop',
    packageId: 'landing',
    name: 'Rapi Barbershop',
    type: 'Landing Page Harga, Galeri & Booking WhatsApp',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Antrean dan jadwal barber diatur lewat chat, sehingga pelanggan sering datang saat kursi penuh.',
    solution: 'Satu halaman berisi daftar harga, galeri hasil potongan, jam kosong, dan tombol booking yang mengisi pesan WhatsApp.',
    results: ['Target skor PageSpeed mobile 90+', 'Harga jelas sebelum pelanggan bertanya', 'Booking cukup dari satu tombol'],
  },
  {
    id: 'katering-bu-sari',
    tab: 'Katering',
    packageId: 'landing',
    name: 'Katering Bu Sari',
    type: 'Landing Page Paket Katering & Cara Pesan',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Calon pemesan menanyakan paket, minimal pesanan, dan cara bayar berulang kali lewat chat.',
    solution: 'Paket, harga, minimal pesanan, dan alur pemesanan ditampilkan jelas dengan tombol pesan via WhatsApp.',
    results: ['Target skor PageSpeed mobile 90+', 'Paket bisa dibagikan sebagai satu tautan', 'Alur DP dan pengantaran terbaca sekilas'],
  },
  {
    id: 'bimbel-cerdas',
    tab: 'Bimbel',
    packageId: 'company',
    name: 'Bimbel Cerdas Mandiri',
    type: 'Company Profile Program & Jadwal Belajar',
    categories: ['Company Profile'],
    challenge: 'Orang tua sulit membandingkan program, biaya, dan jadwal kelas karena informasi tersebar di brosur dan chat.',
    solution: 'Profil bimbel dengan program per jenjang, tabel jadwal, dan pendaftaran kelas percobaan lewat WhatsApp.',
    results: ['Target skor PageSpeed mobile 90+', 'Program dan biaya terbaca dalam satu halaman', 'Pendaftaran kelas percobaan satu tombol'],
  },
  {
    id: 'batik-lestari',
    tab: 'Batik',
    packageId: 'toko',
    name: 'Batik Lestari',
    type: 'Toko Online Batik Tulis & Cap',
    categories: ['UMKM', 'Toko Online'],
    challenge: 'Katalog kain dikirim sebagai foto di chat, sementara stok dan ongkos kirim harus dicek manual untuk tiap pembeli.',
    solution: 'Katalog kain berharga dengan keranjang, ongkos kirim sesuai kota, dan pembayaran QRIS atau transfer.',
    results: ['Target skor PageSpeed mobile 90+', 'Pembeli memilih kain tanpa harus bertanya', 'Ongkos kirim terlihat sebelum bayar'],
  },
  {
    id: 'restoran-sagara',
    tab: 'Restoran',
    packageId: 'company',
    name: 'Sagara Dining',
    type: 'Company Profile Restoran, Menu & Reservasi',
    categories: ['UMKM', 'Company Profile'],
    challenge: 'Tamu menanyakan menu, harga, dan ketersediaan ruang privat berulang kali lewat telepon.',
    solution: 'Menu berharga, informasi ruang privat, dan tombol reservasi yang mengisi pesan WhatsApp.',
    results: ['Target skor PageSpeed mobile 90+', 'Menu terbaca sebelum tamu datang', 'Reservasi cukup dari satu tombol'],
  },
  {
    id: 'spa-ayu',
    tab: 'Kecantikan',
    packageId: 'landing',
    name: 'Ayu Beauty Care',
    type: 'Landing Page Perawatan, Harga & Booking',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Daftar perawatan hanya berupa foto brosur, dan jadwal diatur lewat chat yang panjang.',
    solution: 'Satu halaman berisi perawatan, harga, jam buka, dan booking via WhatsApp.',
    results: ['Target skor PageSpeed mobile 90+', 'Harga jelas sejak awal', 'Booking lebih ringkas'],
  },
  {
    id: 'properti-griya',
    tab: 'Properti',
    packageId: 'company',
    name: 'Griya Asri Properti',
    type: 'Profil Pengembang, Pilihan Unit & Jadwal Survei',
    categories: ['Company Profile'],
    challenge: 'Calon pembeli sulit membandingkan tipe unit karena brosur tersebar dan cepat usang.',
    solution: 'Katalog tipe rumah dengan spesifikasi, simulasi cicilan, dan tombol jadwal survei.',
    results: ['Target skor PageSpeed mobile 90+', 'Semua tipe dalam satu tautan', 'Survei dijadwalkan dari satu tombol'],
  },
  {
    id: 'travel-safar',
    tab: 'Travel umrah',
    packageId: 'company',
    name: 'Safar Berkah Tour',
    type: 'Profil Biro Perjalanan & Paket Keberangkatan',
    categories: ['Company Profile'],
    challenge: 'Calon jamaah ingin tahu jadwal, hotel, dan biaya sebelum mau datang ke kantor.',
    solution: 'Paket keberangkatan, alur pendaftaran, dan konsultasi via WhatsApp dalam satu situs.',
    results: ['Target skor PageSpeed mobile 90+', 'Biaya dan jadwal terbaca jelas', 'Konsultasi langsung dari halaman paket'],
  },
  {
    id: 'laundry-wangi',
    tab: 'Laundry',
    packageId: 'landing',
    name: 'Laundry Wangi',
    type: 'Landing Page Harga & Antar-Jemput',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Pelanggan menanyakan harga per kilo dan jam jemput berulang-ulang lewat chat.',
    solution: 'Satu halaman berisi daftar harga, cara pesan antar-jemput, dan tombol WhatsApp.',
    results: ['Harga terbaca tanpa bertanya', 'Permintaan jemput cukup satu tombol', 'Target skor PageSpeed mobile 90+'],
  },
  {
    id: 'bengkel-maju',
    tab: 'Bengkel',
    packageId: 'landing',
    name: 'Maju Motor',
    type: 'Landing Page Servis & Booking',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Pemilik motor ragu datang karena tidak tahu kisaran biaya.',
    solution: 'Daftar harga jasa, alur servis yang meminta persetujuan biaya, dan tombol booking.',
    results: ['Kisaran biaya terlihat sejak awal', 'Booking jam servis lewat WhatsApp', 'Target skor PageSpeed mobile 90+'],
  },
  {
    id: 'kue-melati',
    tab: 'Toko kue',
    packageId: 'toko',
    name: 'Dapur Kue Melati',
    type: 'Toko Online Kue & Pesanan Khusus',
    categories: ['UMKM', 'Toko Online'],
    challenge: 'Pesanan kue tercecer di chat dan sering kurang keterangan.',
    solution: 'Katalog berharga, penjelasan pesanan khusus, dan alur DP dengan tanggal ambil.',
    results: ['Katalog bisa dibagikan lewat satu tautan', 'Syarat pesanan tertulis jelas', 'Siap dikembangkan dengan keranjang pesanan'],
  },
  {
    id: 'studio-cahaya',
    tab: 'Studio foto',
    packageId: 'landing',
    name: 'Studio Cahaya',
    type: 'Landing Page Paket Foto & Booking',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Calon pelanggan sulit membandingkan paket dan jam kosong.',
    solution: 'Paket berharga, foto ruang studio, jam sesi, dan tombol booking.',
    results: ['Paket mudah dibandingkan', 'Booking sesi lewat WhatsApp', 'Target skor PageSpeed mobile 90+'],
  },
  {
    id: 'skincare-embun',
    tab: 'Skincare',
    packageId: 'toko',
    name: 'Embun Skin',
    type: 'Toko Online Perawatan Kulit',
    categories: ['UMKM', 'Toko Online'],
    challenge: 'Pembeli ingin tahu kandungan dan urutan pakai sebelum membeli.',
    solution: 'Katalog produk, urutan pakai, dan ruang untuk kandungan serta nomor izin edar.',
    results: ['Informasi produk terbuka', 'Pesanan lewat WhatsApp atau marketplace', 'Tanpa klaim hasil yang dilebih-lebihkan'],
  },
  {
    id: 'konsultan-arah',
    tab: 'Konsultan',
    packageId: 'company',
    name: 'Arah Konsultan',
    type: 'Company Profile Jasa Konsultasi',
    categories: ['Company Profile'],
    challenge: 'Jasa konsultasi sulit dipercaya bila lingkup dan biayanya tidak jelas.',
    solution: 'Profil berisi layanan, biaya awal, cara kerja, dan jadwal konsultasi.',
    results: ['Lingkup layanan jelas', 'Jadwal konsultasi lewat satu tombol', 'Target skor PageSpeed mobile 90+'],
  },
  {
    id: 'acara-temu',
    tab: 'Event',
    packageId: 'landing',
    name: 'Temu Usaha 2027',
    type: 'Landing Page Promosi Acara',
    categories: ['Landing Page'],
    challenge: 'Info acara tersebar di poster dan calon peserta bingung cara mendaftar.',
    solution: 'Satu halaman berisi tanggal, jadwal, tiket, dan tombol daftar.',
    results: ['Semua info di satu tautan', 'Pendaftaran lewat WhatsApp', 'Mudah dibagikan di media sosial'],
  },
  {
    id: 'kreator-dimas',
    tab: 'Kreator',
    packageId: 'landing',
    name: 'Dimas Arya',
    type: 'Portofolio Kreator & Freelancer',
    categories: ['UMKM', 'Landing Page'],
    challenge: 'Karya hanya tersebar di media sosial dan harga sulit ditanyakan.',
    solution: 'Portofolio berisi karya pilihan, daftar jasa, dan proses kerja.',
    results: ['Karya terkumpul di satu tempat', 'Harga awal terlihat', 'Siap dilengkapi artikel atau jadwal booking'],
  },
  {
    id: 'sekolah-cendana',
    tab: 'Sekolah',
    packageId: 'company',
    name: 'SMP Tunas Cendana',
    type: 'Website Sekolah: Profil, Pengumuman, PPDB',
    categories: ['Company Profile'],
    challenge: 'Orang tua mencari jadwal dan syarat pendaftaran dari pesan berantai.',
    solution: 'Profil sekolah dengan pengumuman, alur PPDB, dan kontak tata usaha.',
    results: ['Pengumuman satu sumber', 'Alur pendaftaran jelas', 'Target skor PageSpeed mobile 90+'],
  },
  {
    id: 'bunga-pagi',
    tab: 'Toko bunga',
    packageId: 'toko',
    name: 'Bunga Pagi Studio',
    type: 'Toko Online Buket Bunga & Pesanan Rangkai',
    categories: ['UMKM', 'Toko Online'],
    challenge: 'Pilihan buket, kisaran harga, dan cara pesan sulit dicari saat pelanggan hanya melihat unggahan media sosial.',
    solution: 'Katalog buket dengan ukuran dan harga, panduan pesan untuk hari spesial, serta tombol konsultasi WhatsApp.',
    results: ['Pilihan buket mudah dibandingkan', 'Pesanan khusus punya alur yang jelas', 'Satu tautan untuk katalog dan kontak'],
  },
  {
    id: 'kayu-ruang',
    tab: 'Furnitur',
    packageId: 'toko',
    name: 'Ruang Kayu',
    type: 'Toko Online Furnitur Jati & Pesanan Custom',
    categories: ['UMKM', 'Toko Online'],
    challenge: 'Spesifikasi ukuran, pilihan finishing, dan alur pesanan custom sering ditanyakan berulang lewat chat.',
    solution: 'Katalog furnitur dengan filter ruang, daftar pilihan sementara, panduan material, dan alur pesanan ukuran khusus.',
    results: ['Filter ruang memudahkan pencarian', 'Daftar pilihan otomatis menghitung estimasi', 'Alur custom ukuran terbaca jelas'],
  },
  {
    id: 'sora-linen',
    tab: 'Fashion',
    packageId: 'toko',
    name: 'Sora Linen',
    type: 'Toko Online Fashion Linen & Panduan Ukuran',
    categories: ['UMKM', 'Toko Online'],
    challenge: 'Pembeli ragu memesan pakaian online karena sulit mengecek detail ukuran, warna, dan perawatan kain.',
    solution: 'Katalog fashion editorial dengan filter jenis pakaian, pilih ukuran langsung di kartu, tas belanja, dan tabel ukuran.',
    results: ['Pilih ukuran sebelum masuk tas', 'Tabel ukuran mengurangi risiko retur', 'Tampilan lookbook yang rapi di ponsel'],
  },
  {
    id: 'lintas-kargo',
    tab: 'Logistik',
    packageId: 'company',
    name: 'Lintas Kargo Nusantara',
    type: 'Company Profile Ekspedisi, Rute & Simulasi Tarif',
    categories: ['Company Profile'],
    challenge: 'Klien bisnis butuh kejelasan jenis armada, cakupan rute, dan perkiraan ongkos kirim sebelum meminta penawaran resmi.',
    solution: 'Profil ekspedisi B2B dengan simulasi estimasi tarif, layanan LTL/FTL/kontainer, tabel rute, dan alur pengiriman.',
    results: ['Simulasi tarif langsung di halaman depan', 'Layanan dan rute mudah dibandingkan', 'Siap dipakai untuk pendekatan klien korporat'],
  },
  {
    id: 'sela-interior',
    tab: 'Interior',
    packageId: 'company',
    name: 'Sela Interior Studio',
    type: 'Company Profile & Landing Page Desain Interior',
    categories: ['Company Profile', 'Landing Page'],
    challenge: 'Calon klien sulit memahami tahapan kerja, cakupan jasa desain vs bangun, dan kisaran biaya per meter.',
    solution: 'Portofolio ruang editorial dengan tiga pilihan paket transparan, proses kerja empat tahap, dan ajakan jadwal survei.',
    results: ['Paket desain dan bangun dibedakan jelas', 'Portofolio proyek tampil menonjol', 'Satu tombol untuk jadwal survei lokasi'],
  },
  {
    id: 'sahabat-baca',
    tab: 'Nirlaba',
    packageId: 'company',
    name: 'Yayasan Sahabat Baca',
    type: 'Profil Lembaga Nirlaba, Program & Laporan Dampak',
    categories: ['Company Profile', 'Organisasi Nirlaba'],
    challenge: 'Calon relawan dan donatur kesulitan memahami program, kebutuhan terbaru, serta laporan penggunaan dukungan.',
    solution: 'Situs lembaga dengan misi, program aktif, cerita lapangan, laporan ringkas, dan jalur relawan maupun donasi.',
    results: ['Program dan kebutuhan mudah ditemukan', 'Laporan dampak punya halaman khusus', 'Calon relawan tahu cara ikut membantu'],
  },
  {
    id: 'kriya-nusantara',
    tab: 'Kriya daerah',
    packageId: 'toko',
    name: 'Rupa Loka Kriya',
    type: 'Galeri & Katalog Produk Kurasi Kerajinan Daerah',
    categories: ['UMKM', 'Toko Online', 'Kriya & Kerajinan'],
    challenge: 'Cerita pembuat, asal bahan, dan detail setiap karya sering hilang saat produk hanya dipajang di marketplace.',
    solution: 'Katalog kurasi dengan pencarian dan filter, detail asal/bahan/ukuran/stok, daftar pilihan, dan total estimasi lokal tanpa checkout.',
    results: ['Pencarian dan filter kategori langsung bekerja', 'Detail karya tampil dalam dialog', 'Tas pilihan menghitung estimasi tanpa mengirim pesanan'],
  },
];

// Enam desain terbaik yang tampil di "Semua", beranda, dan awal formulir. Urutan di sini = urutan tampil.
const featuredIds = ['klinik-gigi', 'kopi-senja', 'restoran-sagara', 'anyam-rumah', 'properti-griya', 'barbershop-rapi'];
export const featuredProjects = featuredIds.map((id) => projects.find((p) => p.id === id));

// Urutan baris tabel paket. Setiap paket wajib mengisi semua kunci ini di `specs`.
export const specRows = [
  ['pages', 'Jumlah halaman'],
  ['duration', 'Waktu pengerjaan'],
  ['design', 'Desain'],
  ['domain', 'Domain, hosting & SSL'],
  ['email', 'Email bisnis'],
  ['setup', 'Biaya setup awal'],
  ['assets', 'Logo & gambar'],
  ['content', 'Konten'],
  ['seo', 'SEO & Google'],
  ['revision', 'Revisi desain'],
  ['warranty', 'Garansi perbaikan'],
  ['renewal', 'Perpanjangan tahun ke-2'],
];

// Harga perkenalan. Setelah kuota klien terpenuhi, ubah `active` menjadi false lalu build ulang:
// harga normal dan fasilitas normal otomatis dipakai di seluruh situs.
export const launch = {
  active: true,
  note: 'Harga perkenalan untuk 10 klien pertama, dengan imbalan testimoni dan izin menampilkan website Anda di portofolio kami.',
};

const basePackages = [
  {
    id: 'landing',
    name: 'Landing Page',
    price: 'Rp 950.000',
    launch: { price: 'Rp 750.000' },
    tagline: 'Satu halaman yang meyakinkan untuk produk, jasa, atau kampanye.',
    specs: {
      pages: '1 halaman, hingga 7 bagian',
      duration: '3 hari kerja',
      design: 'Disesuaikan dengan brand, mobile-first',
      domain: '.com, .my.id, atau .web.id, gratis 1 tahun',
      email: '2 akun',
      setup: 'Gratis',
      assets: 'Favicon dan penyuntingan 5 gambar',
      content: 'Penyuntingan teks dari materi Anda',
      seo: 'SEO on-page dan pendaftaran indeks Google',
      revision: '2 putaran',
      warranty: '30 hari',
      renewal: 'Rp 550.000 per tahun',
    },
  },
  {
    id: 'company',
    name: 'Company Profile',
    price: 'Rp 2.000.000',
    launch: { price: 'Rp 1.500.000', specs: { pages: 'Hingga 5 halaman' } },
    badge: 'Rekomendasi',
    tagline: 'Wajah resmi perusahaan yang bisa Anda perbarui sendiri.',
    specs: {
      pages: 'Hingga 10 halaman',
      duration: '7 hari kerja',
      design: 'Dirancang khusus, bukan template jadi',
      domain: '.com, .id, atau .co.id, gratis 1 tahun',
      email: '10 akun',
      setup: 'Gratis',
      assets: 'Logo sederhana, favicon, 20 gambar, 1 banner',
      content: 'Copywriting halaman utama dan panel kelola konten',
      seo: 'SEO on-page, Search Console, Analytics, Google Business Profile',
      revision: '3 putaran',
      warranty: '60 hari + 1 sesi pelatihan',
      renewal: 'Rp 950.000 per tahun',
    },
  },
  {
    id: 'toko',
    name: 'Toko Online & Custom',
    price: 'Rp 3.500.000',
    launch: { price: 'Rp 1.750.000', specs: { pages: 'Katalog dan sistem order dasar; fitur tambahan dihitung terpisah' } },
    prefix: 'Mulai',
    tagline: 'Katalog, pemesanan, atau sistem yang mengikuti alur bisnis Anda.',
    specs: {
      pages: 'Hingga 20 halaman + katalog dan keranjang',
      duration: '14–21 hari kerja',
      design: 'Dirancang khusus, termasuk alur transaksi',
      domain: '.com, .id, atau .co.id, gratis 1 tahun',
      email: '15 akun',
      setup: 'Gratis',
      assets: 'Logo sederhana, favicon, 50 gambar, 3 banner',
      content: 'Dashboard admin dan unggah 30 produk awal',
      seo: 'SEO produk, Search Console, pelacakan konversi',
      revision: '3 putaran per tahap',
      warranty: '90 hari + prioritas dukungan',
      renewal: 'Mulai Rp 1.200.000 per tahun',
    },
  },
];

export const packages = basePackages.map(({ launch: offer, ...pkg }) =>
  launch.active
    ? { ...pkg, price: offer.price, normalPrice: pkg.price, specs: { ...pkg.specs, ...offer.specs } }
    : pkg,
);

// Paket perawatan bulanan: pendapatan berulang setelah website online. Ubah isi dan harga di sini.
export const maintenancePlans = [
  {
    id: 'dasar',
    name: 'Dasar',
    price: 'Rp 50.000',
    note: 'Untuk website yang jarang berubah',
    items: ['Pemantauan website tetap aktif', 'Cadangan berkala', 'Perbaikan galat teknis', '1 perubahan kecil per bulan (teks atau foto)'],
  },
  {
    id: 'tumbuh',
    name: 'Tumbuh',
    price: 'Rp 125.000',
    badge: 'Rekomendasi',
    note: 'Untuk usaha yang ingin ditemukan di Google',
    items: ['Semua isi paket Dasar', '3 perubahan per bulan', '1 artikel SEO setiap 2 bulan', 'Laporan Search Console bulanan'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'Rp 250.000',
    note: 'Untuk usaha yang aktif berkembang',
    items: ['Semua isi paket Tumbuh', '5 perubahan per bulan', '1 artikel SEO per bulan', 'Optimasi kecepatan berkala', 'Respons prioritas'],
  },
];

// Paket tambahan di luar tiga paket utama (urutan `packages` dipakai di banyak halaman, jangan disisipi).
const baseExtraPackages = [
  {
    id: 'template',
    name: 'Paket Template',
    price: 'Rp 850.000',
    launch: { price: 'Rp 650.000' },
    tagline: 'Pilih dari puluhan desain siap pakai, Anda kirim teks dan foto.',
    items: ['Domain dan hosting gratis 1 tahun', 'Teks dan foto dari Anda, kami pasang', 'Selesai 2–3 hari kerja', 'Perpanjangan Rp 450.000 per tahun'],
  },
  {
    id: 'kartu',
    name: 'Kartu Nama Digital',
    price: 'Rp 500.000',
    launch: { price: 'Rp 350.000' },
    tagline: 'Satu layar ringkas berisi profil, tautan sosial, dan tombol WhatsApp.',
    items: ['1 halaman singkat', 'Domain .my.id atau .web.id gratis 1 tahun', '1 email bisnis', 'Selesai 1–2 hari kerja'],
  },
  {
    id: 'landing-plus',
    name: 'Landing Page Plus',
    price: 'Rp 1.500.000',
    launch: { price: 'Rp 1.000.000' },
    tagline: 'Landing page yang langsung disiapkan untuk ditemukan di Google.',
    items: ['Semua isi Landing Page', 'Profil Bisnis Google disiapkan', '2 artikel SEO pertama', '3 putaran revisi'],
  },
  {
    id: 'umkm-lengkap',
    name: 'Paket UMKM Lengkap',
    price: 'Rp 2.900.000',
    launch: { price: 'Rp 1.900.000' },
    tagline: 'Company Profile ditambah bekal tiga bulan pertama.',
    items: ['Semua isi Company Profile (hingga 5 halaman)', 'Perawatan Dasar gratis 3 bulan', '2 artikel SEO pertama', 'Profil Bisnis Google disiapkan'],
  },
  {
    id: 'toko-pro',
    name: 'Toko Online Pro',
    prefix: 'Mulai',
    price: 'Rp 5.000.000',
    launch: { price: 'Rp 3.000.000' },
    tagline: 'Toko dengan pembayaran otomatis dan ongkos kirim terintegrasi.',
    items: ['Semua isi Toko Online', 'Payment gateway dan cek ongkir', 'Hingga 100 produk awal', 'Pelatihan pengelolaan toko'],
  },
];

export const extraPackages = baseExtraPackages.map(({ launch: offer, ...pkg }) =>
  launch.active ? { ...pkg, price: offer.price, normalPrice: pkg.price } : pkg,
);

export function extraPackageMessage(pkg) {
  const price = pkg.prefix ? `${pkg.prefix.toLowerCase()} ${pkg.price}` : pkg.price;
  return `Halo Pandoo Studio, saya tertarik dengan paket ${pkg.name} (${price}). Boleh minta info lebih lanjut?`;
}

export const addOns = [
  ['Halaman tambahan', 'Rp 150.000 / halaman'],
  ['Penulisan teks (copywriting)', 'Rp 100.000 / halaman'],
  ['Artikel SEO', 'Rp 100.000 / artikel'],
  ['Pengaturan Profil Bisnis Google', 'Rp 250.000 (sudah termasuk di Company Profile)'],
  ['Formulir pesanan tercatat otomatis ke Google Sheet', 'Rp 350.000'],
  ['Logo sederhana', 'Rp 250.000'],
  ['Payment gateway / ongkir', 'Mulai Rp 750.000'],
  ['Pengerjaan kilat (selesai separuh waktu)', '+30% dari harga paket'],
];

export function maintenanceMessage(plan) {
  return `Halo Pandoo Studio, saya tertarik dengan paket perawatan ${plan.name} (${plan.price} per bulan). Boleh minta info lebih lanjut?`;
}
export function packageMessage(pkg) {
  const price = pkg.prefix ? `${pkg.prefix.toLowerCase()} ${pkg.price}` : pkg.price;
  return `Halo Pandoo Studio, saya tertarik dengan paket ${pkg.name} (${price}). Boleh minta info lebih lanjut?`;
}

export const steps = [
  {
    title: 'Konsultasi',
    text: 'Kita petakan tujuan, calon pelanggan, dan kebutuhan halaman. Anda menerima usulan lingkup dan biaya.',
  },
  {
    title: 'DP 50% & Kirim Materi',
    text: 'Uang muka dibayar, lalu Anda mengirim logo, foto, dan informasi bisnis.',
  },
  {
    title: 'Desain & Coding',
    text: 'Kami merancang tampilan, mengumpulkan masukan, lalu membangun website.',
  },
  {
    title: 'Review, Pelunasan & Online',
    text: 'Anda memeriksa hasil akhir, melunasi sisa 50%, dan website kami luncurkan.',
  },
];

// Dipakai untuk tampilan FAQ sekaligus JSON-LD FAQPage, jadi keduanya selalu sama.
export const faqs = [
  {
    q: 'Berapa biaya perpanjangan di tahun ke-2?',
    a: 'Perpanjangan domain, hosting, dan SSL adalah Rp 550.000 per tahun untuk Landing Page, Rp 950.000 untuk Company Profile, dan mulai Rp 1.200.000 untuk Toko Online. Tagihan kami informasikan sebelum jatuh tempo.',
  },
  {
    q: 'Apakah Pandoo membantu membuat konten atau copywriting?',
    a: 'Ya. Pada paket Landing Page kami menyunting teks dari materi Anda. Pada paket Company Profile, copywriting halaman utama sudah termasuk: Anda cukup menyampaikan informasi bisnis, kami yang menyusunnya.',
  },
  {
    q: 'Apakah saya bisa meminta invoice resmi?',
    a: 'Bisa. Invoice resmi kami kirimkan untuk setiap pembayaran, baik DP maupun pelunasan. Beri tahu nama usaha yang ingin dicantumkan.',
  },
  {
    q: 'Apakah ada garansi maintenance setelah website online?',
    a: 'Ada. Garansi perbaikan error berlaku minimal 30 hari: 30 hari untuk Landing Page, 60 hari untuk Company Profile, dan 90 hari untuk Toko Online. Fitur atau halaman baru di luar kesepakatan dihitung terpisah.',
  },
];
