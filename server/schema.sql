CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  kategori TEXT NOT NULL,
  kota TEXT NOT NULL DEFAULT '',
  telp TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'New',
  tindak TEXT,
  alamat TEXT NOT NULL DEFAULT '',
  dihubungi TEXT,
  followup INTEGER NOT NULL DEFAULT 0,
  desain TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS riwayat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL REFERENCES leads(id),
  tanggal TEXT NOT NULL,
  catatan TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  klien TEXT NOT NULL,
  proyek TEXT NOT NULL,
  paket TEXT NOT NULL,
  harga INTEGER NOT NULL,
  tenggat TEXT NOT NULL,
  maju INTEGER NOT NULL DEFAULT 0,
  dibuat TEXT,
  selesai_pada TEXT
);
-- Pengingat yang sudah terkirim.
CREATE TABLE IF NOT EXISTS ingat (kunci TEXT PRIMARY KEY);
-- Satu pesanan hanya punya satu DP dan satu pelunasan, jadi ketukan ganda tidak tercatat dua kali.
CREATE TABLE IF NOT EXISTS bayar (
  order_id INTEGER NOT NULL REFERENCES orders(id),
  jenis TEXT NOT NULL,
  tanggal TEXT NOT NULL,
  jumlah INTEGER NOT NULL,
  PRIMARY KEY (order_id, jenis)
);
CREATE TABLE IF NOT EXISTS ubah_tenggat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  tanggal TEXT NOT NULL,
  dari TEXT NOT NULL,
  ke TEXT NOT NULL,
  alasan TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS trx (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tanggal TEXT NOT NULL,
  ket TEXT NOT NULL,
  kat TEXT NOT NULL,
  jumlah INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS rawat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  klien TEXT NOT NULL,
  jenis TEXT NOT NULL,
  nama TEXT NOT NULL,
  habis TEXT NOT NULL
);
