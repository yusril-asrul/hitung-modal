// Menyimpan aplikasi di HP supaya bisa dibuka tanpa internet.
// VERSI diisi otomatis oleh: node perbarui-versi.js (jalankan setiap sebelum rilis).
const VERSI = 'a6efecbb92';
const BERKAS = [
  './', 'style.css', 'hitung.js', 'gambar.js', 'pasang.js', 'app.js', 'manifest.webmanifest',
  'ikon/ikon-192.png', 'ikon/ikon-512.png', 'ikon/ikon-180.png',
];
const CACHE = 'hitung-hpp-' + VERSI;
const CACHE_HURUF = 'hitung-hpp-huruf';
const CSS_HURUF = 'https://fonts.googleapis.com/css2?family=Lilita+One&family=Rubik:wght@400;500;700&display=swap';
const HOST_HURUF = ['fonts.googleapis.com', 'fonts.gstatic.com'];

// Huruf hanya pemanis: kalau gagal diambil, aplikasi memakai huruf bawaan HP.
async function simpanHuruf() {
  try {
    const cache = await caches.open(CACHE_HURUF);
    if (await cache.match(CSS_HURUF, { ignoreVary: true })) return;
    const res = await fetch(CSS_HURUF);
    if (!res.ok) return;
    const css = await res.clone().text();
    const latin = [...css.matchAll(/\/\* latin \*\/[^}]*?url\(([^)]+)\)/g)].map((m) => m[1]);
    await cache.addAll([...new Set(latin)]);
    await cache.put(CSS_HURUF, res);
  } catch { /* dicoba lagi saat aplikasi dibuka berikutnya */ }
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(BERKAS.map((b) => new Request(b, { cache: 'reload' })));
    // Aman langsung aktif: halaman yang terbuka sudah memuat semua skripnya di awal.
    await self.skipWaiting();
  })());
});

// Diminta halaman setelah aplikasi siap, supaya sinyal lemah tidak menahan mode offline.
self.addEventListener('message', (e) => {
  if (e.data === 'simpan-huruf') e.waitUntil(simpanHuruf());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nama of await caches.keys()) {
      if (nama.startsWith('hitung-hpp-') && nama !== CACHE && nama !== CACHE_HURUF) await caches.delete(nama);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (HOST_HURUF.includes(url.hostname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_HURUF);
      return (await cache.match(request, { ignoreVary: true })) || fetch(request);
    })());
    return;
  }
  if (!url.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const ada = request.mode === 'navigate' ? await cache.match('./') : await cache.match(request, { ignoreSearch: true });
    return ada || fetch(request);
  })());
});
