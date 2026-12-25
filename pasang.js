// Mode offline dan ajakan memasang aplikasi di layar utama HP.
(function () {
  const lokal = ['localhost', '127.0.0.1'].includes(location.hostname);
  // Saat dikembangkan di komputer, simpanan offline dimatikan supaya perubahan langsung terlihat.
  // Untuk mengujinya buka dengan ?uji-pwa
  if ('serviceWorker' in navigator && (!lokal || location.search.includes('uji-pwa'))) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* tetap jalan, hanya tidak bisa offline */ });
    navigator.serviceWorker.ready.then((r) => r.active.postMessage('simpan-huruf'));
    // Minta HP tidak membuang isian saat memorinya penuh.
    navigator.storage?.persist?.().catch(() => {});
  }

  const ua = navigator.userAgent;
  const iphone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  // Browser di dalam Instagram, Facebook, dan TikTok tidak bisa memasang aplikasi.
  const dalamMedsos = /Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance|BytedanceWebview/i.test(ua);
  let terpasang = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let undangan = null;

  const kotak = (isi) => `<div class="pasang"><img src="ikon/ikon-192.png" alt="" width="56" height="56"><div>${isi}</div></div>`;

  function isi() {
    if (terpasang) return '';
    if (dalamMedsos) return kotak(`<b>Mau disimpan di HP?</b><p>Buka dulu di ${iphone ? 'Safari' : 'Chrome'}: ketuk titik tiga di pojok, lalu pilih buka di browser.</p>`);
    if (undangan) return kotak('<b>Simpan di HP</b><p>Bisa dibuka tanpa internet, tidak perlu Play Store.</p><button type="button" data-aksi="pasang">Pasang sekarang</button>');
    if (iphone) return kotak('<b>Simpan di HP</b><p>Ketuk tombol Bagikan, lalu pilih Tambahkan ke Layar Utama.</p>');
    return '';
  }
  function gambar() {
    const el = document.getElementById('pasang');
    if (el) el.innerHTML = isi();
  }

  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); undangan = e; gambar(); });
  window.addEventListener('appinstalled', () => { terpasang = true; undangan = null; gambar(); });

  window.Pasang = {
    gambar,
    async mulai() {
      if (!undangan) return;
      const u = undangan;
      undangan = null; // undangan hanya bisa dipakai sekali
      await u.prompt();
      gambar();
    },
  };
})();
