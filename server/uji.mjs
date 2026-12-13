// Uji API terhadap server lokal: npx wrangler dev, lalu node uji.mjs
// Memakai token uji dari .dev.vars (TELEGRAM_TOKEN=123:uji-lokal-saja, OWNER_ID=1).
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';

const TOKEN = '123:uji-lokal-saja';
const DASAR = process.env.DASAR || 'http://127.0.0.1:8787';

export function initData(id = 1, umur = 0, token = TOKEN) {
  const isi = { auth_date: String(Math.floor(Date.now() / 1000) - umur), query_id: 'uji', user: JSON.stringify({ id, first_name: 'Uji' }) };
  const teks = Object.entries(isi).map(([k, v]) => `${k}=${v}`).sort().join('\n');
  const rahasia = createHmac('sha256', 'WebAppData').update(token).digest();
  return new URLSearchParams({ ...isi, hash: createHmac('sha256', rahasia).update(teks).digest('hex') }).toString();
}

async function panggil(alamat, isi, data = initData()) {
  const res = await fetch(`${DASAR}/api/${alamat}`, {
    method: isi ? 'POST' : 'GET',
    headers: { Authorization: `tma ${data}`, 'Content-Type': 'application/json' },
    body: isi && JSON.stringify(isi),
  });
  return [res.status, await res.json()];
}

// Penolakan
assert.equal((await panggil('data', null, ''))[0], 401);
assert.equal((await panggil('data', null, initData(1, 0, 'token-salah')))[0], 401);
assert.equal((await panggil('data', null, initData(1, 90000)))[0], 401);
assert.equal((await panggil('data', null, initData(2)))[0], 403);
assert.equal((await panggil('data', null, initData(1).replace('uji', 'xxx')))[0], 401);
assert.equal((await panggil('leads', { nama: 'x', kategori: 'Kafe', kota: 'Solo', telp: '1' }, ''))[0], 401);

// Alur
let [s, d] = await panggil('leads', { nama: 'Kafe <Uji>', kategori: 'Kafe', kota: 'Solo', telp: '0812' });
assert.equal(s, 200);
const lead = d.leads[0].id;
[s, d] = await panggil(`leads/${lead}/tindak`, { catatan: 'Pesan pertama', tindak: '2026-12-20' });
assert.equal(d.leads.find((l) => l.id === lead).status, 'Contacted');
assert.equal((await panggil(`leads/${lead}/status`, { status: 'Ngawur' }))[0], 400);
assert.equal((await panggil('orders', { klien: 'A', proyek: 'B', paket: 'Landing Page', harga: -1, tenggat: '2026-12-20' }))[0], 400);
assert.equal((await panggil('orders', { klien: 'A', proyek: 'B', paket: 'Landing Page', harga: 100, tenggat: '2026-02-30' }))[0], 400);

[s, d] = await panggil('orders', { klien: 'Dapur Uji', proyek: 'Website', paket: 'Landing Page', harga: 675000, tenggat: '2026-12-20' });
const order = d.orders[0].id;
[s, d] = await panggil(`orders/${order}/bayar`, { jenis: 'DP' });
assert.equal(d.bayar.find((b) => b.order_id === order).jumlah, 337500);
assert.equal((await panggil(`orders/${order}/bayar`, { jenis: 'DP' }))[0], 409);
[s, d] = await panggil(`orders/${order}/bayar`, { jenis: 'Pelunasan' });
assert.equal(d.bayar.filter((b) => b.order_id === order).reduce((n, b) => n + b.jumlah, 0), 675000);
assert.equal((await panggil(`orders/${order}/bayar`, { jenis: 'Pelunasan' }))[0], 409);
[s, d] = await panggil(`orders/${order}/tenggat`, { tenggat: '2026-12-22', alasan: 'Foto terlambat' });
assert.equal(d.ubah[0].dari, '2026-12-20');
[s, d] = await panggil(`orders/${order}/maju`, { maju: 40 });
assert.equal(d.orders.find((o) => o.id === order).maju, 40);
[s, d] = await panggil('trx', { arah: 'keluar', tanggal: '2026-12-13', ket: 'Internet', kat: 'Operasional', jumlah: 50000 });
assert.equal(d.trx[0].jumlah, -50000);
[s, d] = await panggil('rawat', { klien: 'Dapur Uji', jenis: 'Domain', nama: 'uji.my.id', habis: '2027-12-13' });
assert.equal((await panggil(`rawat/${d.rawat.at(-1).id}/panjang`, { habis: '2028-12-13' }))[0], 200);
assert.equal((await panggil('orders/999999/maju', { maju: 1 }))[0], 404);
assert.equal((await panggil('orders/1', { maju: 1 }))[0], 404);
console.log('SEMUA UJI LOLOS');
console.log('LOGIN_UJI=' + initData());
