# Bot pencari klien

Bot Telegram pribadi: mencari usaha yang belum mencantumkan website, mencatat statusnya, dan menyiapkan pesan WhatsApp. **Bot tidak mengirim pesan ke calon klien**; Anda yang menekan kirim.

> **Sejak 13 Desember 2026 bot berjalan di server** (folder `server/`, data di database Cloudflare). Jangan jalankan `pencari-klien.mjs` lagi: ia akan bentrok dengan server. Petunjuk di bawah berlaku untuk versi lama di laptop, dan `bot/data/` tinggal cadangan.

## Pasang (sekali)

1. Di Telegram, buka **@BotFather**, kirim `/newbot`, ikuti petunjuk, lalu salin token.
2. Salin `bot/.env.example` menjadi `bot/.env`, isi `TELEGRAM_TOKEN` dan `NAMA_PENGIRIM`. Jangan bagikan token ke siapa pun.
3. Jalankan `node bot/pencari-klien.mjs`, lalu kirim `/start` ke bot Anda. Ia membalas ID Anda.
4. Isi `OWNER_ID` di `bot/.env`, hentikan bot (`Ctrl+C`), jalankan lagi.

Bot hanya hidup selama perintah itu berjalan di komputer Anda.

## Perintah

| Perintah | Guna |
|---|---|
| `/cari klinik Semarang` | Cari usaha tanpa website (data OpenStreetMap, radius 10 km dari pusat kota) |
| `/tambah nama \| nomor \| jenis \| kota` | Catat temuan dari Google Maps atau kenalan |
| `/nomor 3 0812xxxx` | Isi nomor calon hasil `/cari` |
| `/daftar` | Ringkasan dan antrean yang belum dihubungi |
| `/lihat 3` | Buka satu calon |
| `/followup` | Yang belum membalas setelah 3 hari (sekali saja) |

## Pesanan klien dan pengingat

| Perintah | Guna |
|---|---|
| `/pesanan Dapur Bu Sari \| Landing Page \| 675000 \| 18-12-2026` | Catat pesanan (nama, paket, harga, tenggat). DP dihitung 50% |
| `/pesanan` | Daftar pesanan dan total yang belum dibayar |
| `/dp 1`, `/selesai 1`, `/lunas 1` | Tandai DP masuk, website jadi, lunas |
| `/perpanjang 1 \| domain \| 11-12-2027` | Catat tanggal habis domain atau hosting |

Pengingat dikirim ke Anda saja: DP belum masuk 3 hari, tenggat H-1, pelunasan belum masuk 3 hari setelah selesai, serta 30 dan 7 hari sebelum domain/hosting habis. Pengingat hanya terkirim saat bot hidup; yang terlewat menyusul. Data di `bot/data/pesanan.json`.

## Menampilkan desain

Tautan demo menampilkan gambar pratinjau di WhatsApp. Tombol **Gambar demo untuk dikirim** membuat foto demo berisi nama usaha calon klien (memakai Microsoft Edge di komputer ini); bagikan foto itu ke WhatsApp, karena tautan WhatsApp tidak bisa melampirkan gambar otomatis.

## Batasan

- Data OpenStreetMap di Indonesia belum lengkap, terutama nomor telepon. `/tambah` dari Google Maps biasanya lebih berhasil.
- "Tanpa website" berarti tidak tercatat di peta. Selalu cek dulu.
- Hubungi paling banyak 5 usaha per hari, satu per satu. Yang menolak ditandai **Menolak** dan tidak dihubungi lagi.
- Data calon ada di `bot/data/` (tidak ikut git). Isinya nomor orang: jangan disebarkan.
