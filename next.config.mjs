/** @type {import('next').NextConfig} */
const nextConfig = {
  // Seluruh situs diekspor jadi file statis di folder `out/` (tanpa server function).
  output: 'export',
  // Jangan terbitkan source map: kode asli tidak ikut terkirim ke pengunjung.
  productionBrowserSourceMaps: false,
  // Matikan optimasi gambar di server agar tidak memakan kuota Vercel.
  images: { unoptimized: true },
  // Diperlukan untuk halaman 404 kustom karena situs memakai dua root layout.
  experimental: { globalNotFound: true },
};

export default nextConfig;
