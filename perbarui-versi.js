// Isi VERSI di sw.js dari isi berkas aplikasi. Tanpa ini, HP yang sudah memasang
// aplikasi tidak akan menerima perubahan. Pakai: node perbarui-versi.js [--cek]
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const jalur = (b) => path.join(__dirname, b === './' ? 'index.html' : b);
const sw = fs.readFileSync(jalur('sw.js'), 'utf8');
const berkas = [...sw.match(/const BERKAS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const polaVersi = /const VERSI = '[^']*';/;

const hash = createHash('sha256').update(sw.replace(polaVersi, '').replace(/\r\n/g, '\n'));
for (const b of berkas) {
  const isi = fs.readFileSync(jalur(b));
  hash.update(b).update(b.endsWith('.png') ? isi : isi.toString('utf8').replace(/\r\n/g, '\n'));
}
const baru = sw.replace(polaVersi, `const VERSI = '${hash.digest('hex').slice(0, 10)}';`);

if (process.argv.includes('--cek')) {
  if (baru !== sw) { console.error('VERSI di sw.js belum diperbarui. Jalankan: node perbarui-versi.js'); process.exit(1); }
  console.log('VERSI sudah sesuai.');
} else {
  fs.writeFileSync(jalur('sw.js'), baru);
  console.log(baru.match(polaVersi)[0]);
}
