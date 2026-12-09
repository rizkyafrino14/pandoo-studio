# Pandoo.web.id

Website Pandoo Studio (Panduan Desain & Optimasi Online). Next.js App Router, ekspor statis, Tailwind CSS v4.

## Perintah

```bash
npm install
npm run dev       # pengembangan, http://localhost:3000
npm run build     # hasil statis di folder out/ (termasuk sitemap.xml & robots.txt)
npm run preview   # pratinjau folder out/, http://localhost:4173
npm run images    # buat ulang gambar pratinjau media sosial
```

## Wajib dicek sebelum publikasi

1. **Kontak** (WhatsApp, email, media sosial) ada di `src/lib/site.js`. Pastikan akun @PandooStudio sudah dibuat atas namamu.
2. **Email** sementara memakai Gmail. Ganti ke email domain sendiri jika sudah aktif.
3. **Portofolio** di `src/lib/content.js` adalah studi kasus konsep. Ganti dengan proyek dan angka nyata.
4. **Harga, fasilitas, biaya perpanjangan, dan garansi** di `src/lib/content.js` adalah usulan. Cocokkan dengan biaya modal dan kebijakanmu. `priceRange` ada di `src/lib/seo.js`.

## Harga perkenalan

Aktif untuk 10 klien pertama. Setelah kuota terpenuhi, set `launch.active = false` di `src/lib/content.js`, sesuaikan `priceRange` di `src/lib/seo.js`, lalu build ulang. Harga coret hanya jujur jika harga normal itu benar-benar diberlakukan setelahnya.

## Deploy ke Vercel

Import repository, framework preset Next.js, lalu deploy.
Setelah domain terhubung, daftarkan `https://pandoo.web.id/sitemap.xml` di Google Search Console.

Catatan: paket Hobby (gratis) Vercel ditujukan untuk pemakaian non-komersial. Untuk situs bisnis, cek ketentuannya;
folder `out/` juga bisa diunggah ke hosting statis lain.

## Mengubah konten

- Kontak & menu: `src/lib/site.js`
- Paket, portofolio, FAQ, alur: `src/lib/content.js`
- SEO & JSON-LD: `src/lib/seo.js`

## Panduan visual

Malam `#070B16`, biru `#3D5AFE`, abu `#F3F5FA` (token di `src/app/globals.css`). Tanpa maskot, cahaya hiasan, label kecil di atas judul, atau gambar tiruan.

## Halaman pemesanan

`/pesan`: pilih desain, pilih paket, isi data, lalu pesanan dikirim sebagai pesan WhatsApp. Selama pencatat belum dipasang, kalau pelanggan tidak menekan kirim di WhatsApp, pesanan tidak sampai.

## Pencatatan pesanan otomatis

Pesanan disimpan ke Google Sheet milik Anda.

1. Masuk ke Google dengan akun bisnis, lalu buat spreadsheet kosong (sheets.new). Jangan dibagikan ke publik.
2. Menu **Ekstensi > Apps Script**. Hapus isinya, tempel seluruh `integrasi/pencatat-pesanan.gs`, simpan.
3. **Deploy > Deployment baru > Aplikasi web**. Jalankan sebagai: **Saya**. Yang memiliki akses: **Siapa saja**.
4. Izinkan akses saat diminta. Google memperingatkan bahwa aplikasi belum diverifikasi karena ini skrip buatan sendiri: pilih **Lanjutan**, lalu lanjutkan.
5. Salin URL berakhiran `/exec`, tempel ke `DEFAULT_ORDER_ENDPOINT` di `src/lib/site.js`, lalu build ulang.
6. Kirim satu pesanan percobaan dan pastikan barisnya muncul di sheet.

"Siapa saja" berarti siapa pun bisa mengirim pesanan, bukan membaca sheet. Jika skrip diubah, perbarui lewat **Deploy > Kelola deployment > Edit > Versi baru** agar URL tetap sama.

## Kode diskon

Kode disimpan di tab **Kode** pada Google Sheet yang sama, bukan di kode situs, jadi tidak bisa dibaca dari "lihat sumber". Situs hanya bertanya "apakah kode ini sah?"; daftar kode tidak pernah dikirim keluar.

1. Perbarui skrip: tempel ulang `integrasi/pencatat-pesanan.gs`, lalu **Deploy > Kelola deployment > Edit > Versi baru > Deploy**. URL tidak berubah.
2. Di editor Apps Script pilih fungsi `buatTabKode`, klik **Jalankan** (sekali saja). Tab **Kode** muncul berisi satu contoh.
3. Isi baris kode. Kolom: `Kode`, `Jenis` (`persen` atau `nominal`), `Nilai`, `Maks potongan` (Rp, boleh kosong), `Berlaku sampai` (tanggal, boleh kosong), `Kuota` (boleh kosong), `Terpakai` (otomatis), `Aktif` (`Ya` atau `Tidak`), `Catatan`.
4. Saat pesanan masuk, skrip menghitung ulang potongan dari tab Kode, menambah `Terpakai`, dan mengisi kolom **Kode**, **Potongan**, dan **Total** di tab Pesanan. Harga yang dikirim pelanggan tidak dipercaya untuk menentukan potongan.

Kode diskon berlaku di atas harga perkenalan yang sedang tampil. Hanya ada di jalur pemesanan yang tercatat ke Google Sheet.

## Cek domain

Formulir `/pesan` memeriksa domain lewat DNS publik Google (`dns.google`). Nama yang tidak punya catatan DNS ditampilkan "Kemungkinan tersedia", yang punya ditampilkan "Sudah dipakai". Ini perkiraan, bukan data pendaftar resmi: domain yang terdaftar tetapi belum diarahkan ke mana pun bisa terbaca tersedia. Selalu cek ulang di registrar sebelum menjanjikannya ke pelanggan. Jika `dns.google` dihapus dari `connect-src` di `vercel.json` dan `public/_headers`, pengecekan berhenti.

## Website demo

Ada di `public/demo/*.html` (HTML biasa, `noindex`, bisnis fiktif). Untuk menambah demo: buat file HTML baru, lalu tambahkan entri dengan `id` yang sama di `projects` (`src/lib/content.js`). Tombol "Pesan desain ini" mengarah ke `/pesan?desain=<id>`.

## Keamanan

Header keamanan ada di `vercel.json` (Vercel) dan `public/_headers` (Netlify/Cloudflare Pages). Kode HTML/CSS/JS yang dikirim ke browser tetap bisa dilihat pengunjung; itu berlaku untuk semua website. Jangan pernah menaruh kata sandi atau kunci API di kode ini.

## Foto demo

Foto asli (JPG) disimpan di `foto-asli/` dan tidak ikut dipublikasikan. `npm run foto` mengubahnya menjadi WebP di `public/demo/img/`. Sumber: Unsplash (Atikah Akhtar, Sai Manne, Aalo Lens, Jocelyn Morales), tercantum di kaki tiap halaman demo.
