// Jalankan: node --test hitung-hpp/
const test = require('node:test');
const assert = require('node:assert/strict');
const { hitung, porsiUntukTarget, biayaPerPorsi, saranHarga } = require('./hitung.js');

const contoh = (ubah) => ({
  belanja: [{ nama: 'Beras', jumlah: 150000 }, { nama: 'Telur', jumlah: 250000 }, { nama: 'Kosong', jumlah: null }],
  porsi: 50, laku: 50, hariSeminggu: 6, harga: 13000,
  biaya: [
    { id: 'gas', nama: 'Gas', jumlah: 15000, per: 'hari' },
    { id: 'kemasan', nama: 'Kemasan', jumlah: 500, per: 'porsi' },
    { id: 'sewa', nama: 'Sewa', jumlah: 300000, per: 'bulan' },
    { id: 'upah', nama: 'Upah', jumlah: 75000, per: 'hari' },
  ], ...ubah,
});

test('contoh nasi goreng', () => {
  // 8000 bahan + 300 gas + 500 kemasan + 300000/26/50 sewa + 1500 upah
  const h = hitung(contoh());
  assert.equal(h.totalBelanja, 400000);
  assert.equal(h.modal, 10531);
  assert.equal(h.untung, 2469);
  assert.equal(h.untungSehari, 123450);
});
test('belanja untuk beberapa hari tidak mengubah beban biaya harian', () => {
  const h = hitung(contoh({ porsi: 100 }));
  assert.equal(h.rincian[0].nilai, 4000);
  assert.equal(h.rincian[1].nilai, 300);
});
test('biaya mingguan dibagi hari jualan', () => {
  assert.equal(biayaPerPorsi({ jumlah: 60000, per: 'minggu' }, 50, 6), 200);
});
test('jual di bawah modal berarti rugi', () => {
  assert.equal(hitung(contoh({ harga: 10000 })).untung, -531);
});
test('saran harga dibulatkan ke atas ke Rp500', () => {
  assert.equal(saranHarga(10531, 4000), 15000);
  assert.equal(saranHarga(10000, 3000), 13000);
});
test('data kosong tidak menghasilkan NaN', () => {
  const h = hitung({ belanja: [], porsi: null, laku: null, hariSeminggu: null, harga: null, biaya: [{ jumlah: 5000, per: 'bulan' }] });
  assert.equal(h.modal, 0);
  assert.equal(h.untungSehari, 0);
});
test('porsi untuk target untung', () => {
  // sisa per porsi 13000-8000-500 = 4500; biaya tetap sehari 15000+75000+300000/26 = 101538,46
  assert.equal(porsiUntukTarget(contoh(), 200000), 68); // 301538/4500 = 67,01
  assert.equal(porsiUntukTarget(contoh(), 0), 23);      // balik modal
});
test('porsi target benar-benar mencapai target, kurang satu porsi tidak', () => {
  const n = porsiUntukTarget(contoh(), 200000);
  const untung = (laku) => laku * 4500 - (15000 + 75000 + 300000 / 26);
  assert.ok(untung(n) >= 200000);
  assert.ok(untung(n - 1) < 200000);
});
test('porsi target tidak bergantung pada perkiraan laku sekarang', () => {
  assert.equal(porsiUntukTarget(contoh({ laku: 10 }), 200000), 68);
});
test('harga di bawah modal bahan tidak akan pernah untung', () => {
  assert.equal(porsiUntukTarget(contoh({ harga: 8500 }), 200000), null);
});
test('target pas tidak kelebihan satu porsi', () => {
  assert.equal(porsiUntukTarget(contoh({ biaya: [] }), 100000), 20); // sisa 5000
});
test('versi simpanan offline sesuai isi berkas', () => {
  const { spawnSync } = require('node:child_process');
  const h = spawnSync(process.execPath, [require('node:path').join(__dirname, 'perbarui-versi.js'), '--cek'], { encoding: 'utf8' });
  assert.equal(h.status, 0, h.stderr);
});
