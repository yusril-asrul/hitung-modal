(function () {
  const KUNCI = 'hitung-hpp-v1';
  const { hitung, saranHarga, porsiUntukTarget, hariSebulan } = window.Hpp;
  const Gambar = window.Gambar;
  const $ = (id) => document.getElementById(id);
  const isi = $('isi'), app = $('app');

  // Bahan di sini hanya usulan awal; pedagang bisa mengganti, menambah, atau menghapus.
  const KELOMPOK = [
    { nama: 'Nasi dan lauk', warna: '#ffe07a', menu: {
      'Nasi goreng': ['Beras', 'Telur', 'Ayam', 'Minyak', 'Bumbu, kecap', 'Sayur'],
      'Nasi uduk': ['Beras', 'Santan', 'Telur', 'Tempe, tahu', 'Bumbu', 'Cabai'],
      'Ayam geprek': ['Ayam', 'Tepung', 'Beras', 'Minyak', 'Cabai, bawang', 'Lalapan'],
      'Pecel lele': ['Lele', 'Beras', 'Minyak', 'Bumbu', 'Cabai, tomat', 'Lalapan'],
      'Sate ayam': ['Ayam', 'Kacang tanah', 'Kecap, bumbu', 'Lontong', 'Tusuk sate', 'Arang'],
      'Gado-gado': ['Sayur', 'Kacang tanah', 'Tahu, tempe', 'Telur', 'Lontong', 'Kerupuk'],
    } },
    { nama: 'Mie dan kuah', warna: '#ffcdae', menu: {
      'Mie goreng': ['Mie', 'Telur', 'Ayam', 'Minyak', 'Bumbu, kecap', 'Sayur'],
      'Mie ayam': ['Mie', 'Ayam', 'Sawi', 'Pangsit', 'Bumbu, kecap', 'Minyak'],
      'Bakso': ['Bakso', 'Mie, bihun', 'Tulang kuah', 'Sayur', 'Bumbu', 'Saus, kecap'],
      'Soto ayam': ['Ayam', 'Beras', 'Bihun', 'Telur', 'Bumbu', 'Tauge, seledri'],
      'Seblak': ['Kerupuk', 'Telur', 'Sosis, bakso', 'Cabai', 'Bumbu, kencur', 'Sayur'],
      'Bubur ayam': ['Beras', 'Ayam', 'Cakwe', 'Kacang kedelai', 'Bumbu, kecap', 'Kerupuk'],
    } },
    { nama: 'Jajanan', warna: '#c9e8bd', menu: {
      'Gorengan': ['Tepung', 'Tahu, tempe', 'Sayur', 'Minyak', 'Bumbu', 'Cabai'],
      'Pisang goreng': ['Pisang', 'Tepung', 'Gula', 'Minyak', 'Topping'],
      'Martabak': ['Tepung', 'Telur', 'Gula', 'Mentega', 'Cokelat, keju', 'Susu kental'],
      'Cilok': ['Tepung kanji', 'Tepung terigu', 'Isian', 'Bumbu', 'Saus, kacang'],
      'Siomay': ['Ikan, ayam', 'Tepung', 'Kacang tanah', 'Telur', 'Tahu, kol', 'Bumbu, saus'],
      'Roti bakar': ['Roti', 'Mentega', 'Cokelat, keju', 'Selai', 'Susu kental'],
    } },
    { nama: 'Minuman', warna: '#c4dcf8', menu: {
      'Es teh': ['Teh', 'Gula', 'Es batu', 'Air'],
      'Es jeruk': ['Jeruk', 'Gula', 'Es batu', 'Air'],
      'Jus buah': ['Buah', 'Gula', 'Susu kental', 'Es batu', 'Air'],
      'Kopi': ['Kopi', 'Gula', 'Susu', 'Es batu', 'Air'],
      'Es cendol': ['Cendol', 'Santan', 'Gula merah', 'Es batu'],
      'Es campur': ['Buah', 'Agar, cincau', 'Sirup', 'Susu kental', 'Es batu'],
    } },
  ];
  const MENU = Object.assign({}, ...KELOMPOK.map((k) => k.menu));
  const WARNA = { bahan: '#c81e1e', gas: '#f08a24', kemasan: '#ffd429', sewa: '#5b8def', upah: '#17245e', lain: '#9aa3c7', untung: '#0b7a3e' };
  const PER = { hari: 'per hari', minggu: 'per minggu', bulan: 'per bulan', porsi: 'per porsi' };

  const baru = () => ({
    menu: '', menuLain: false, belanjaUntuk: null, simpanan: {}, belanja: [], porsi: null, laku: null, lakuDiubah: false, hariSeminggu: 6, harga: null, target: 3000,
    mau: { hari: null, bulan: null }, mauPer: 'hari',
    biaya: [
      { id: 'gas', nama: 'Gas', jumlah: null, per: 'hari' },
      { id: 'kemasan', nama: 'Kemasan', bantu: 'Bungkus, plastik, sendok, karet', jumlah: null, per: 'porsi' },
      { id: 'sewa', nama: 'Sewa lapak', bantu: 'Termasuk listrik dan uang kebersihan', jumlah: null, per: 'bulan' },
      { id: 'upah', nama: 'Upah kamu dan yang bantu', bantu: 'Tenagamu juga modal', jumlah: null, per: 'hari' },
      { id: 'lain', nama: 'Lain-lain', bantu: 'Misalnya bensin atau parkir', jumlah: null, per: 'hari' },
    ],
  });

  let d = muat();
  // Isian dari versi sebelum ada simpanan per menu: catat dulu milik menu apa.
  if (d.belanjaUntuk === null && d.belanja.some((b) => b.jumlah)) d.belanjaUntuk = d.menuLain ? 'lain' : d.menu;
  let langkah = 1;

  // Penyimpanan bisa diblokir (mode penyamaran); aplikasi tetap jalan tanpa simpan.
  function muat() {
    try { return Object.assign(baru(), JSON.parse(localStorage.getItem(KUNCI)) || {}); } catch { return baru(); }
  }
  function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch { /* lanjut saja */ } }

  const aman = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const ribuan = (n) => (n == null ? '' : n.toLocaleString('id-ID'));
  const rp = (n) => 'Rp' + Math.abs(Math.round(n)).toLocaleString('id-ID');
  const keAngka = (s) => { const x = s.replace(/\D/g, '').slice(0, 10); return x ? Number(x) : null; };

  // Setiap input menyebut alamat datanya lewat data-ke, misalnya "belanja.0.jumlah".
  function wadah(ke) {
    const p = ke.split('.'), akhir = p.pop();
    return [p.reduce((o, k) => o[k], d), akhir];
  }
  const ambil = (ke) => { const [o, k] = wadah(ke); return o[k]; };
  const taruh = (ke, v) => { const [o, k] = wadah(ke); o[k] = v; };

  // Orang sering mengetik "400" untuk Rp400.000. Tawarkan, jangan ubah diam-diam.
  const perluTanya = (ke, n) => {
    if (!n || n >= 1000) return false;
    const [o] = wadah(ke);
    return o.per !== 'porsi';
  };
  const maksud = (ke) => {
    const n = ambil(ke);
    return `<button type="button" class="maksud" data-maksud="${ke}" ${perluTanya(ke, n) ? '' : 'hidden'}>Maksudnya ${rp((n || 0) * 1000)}? Ketuk untuk ganti</button>`;
  };
  const uang = (ke, label) =>
    `<div class="uang"><span aria-hidden="true">Rp</span><input inputmode="numeric" data-ke="${ke}" data-angka aria-label="${aman(label)}" value="${ribuan(ambil(ke))}" placeholder="0"></div>`;
  const pencacah = (ke, label, geser) =>
    `<div class="hitungan"><button type="button" data-geser="-${geser}" data-untuk="${ke}" aria-label="Kurangi ${geser}">−</button>
     <input inputmode="numeric" data-ke="${ke}" data-angka aria-label="${aman(label)}" value="${ribuan(ambil(ke))}" placeholder="0">
     <button type="button" data-geser="${geser}" data-untuk="${ke}" aria-label="Tambah ${geser}">+</button></div>`;
  const pilihan = (atribut, daftar, terpilih, tulis) =>
    `<div class="pilihan">${daftar.map((x) => `<button type="button" ${atribut}="${x}" aria-pressed="${x === terpilih}">${tulis(x)}</button>`).join('')}</div>`;

  // Jawaban "harus laku berapa porsi", digambar ulang sendiri saat target diketik.
  function jawabTarget() {
    const balik = porsiUntukTarget(d, 0);
    if (balik === null) return `<p class="catatan"><strong>Harga ${rp(d.harga)} belum menutup bahan dan kemasan.</strong> Mau laku berapa pun tetap rugi, jadi naikkan dulu harganya.</p>`;
    const mau = d.mau[d.mauPer], bulanan = d.mauPer === 'bulan';
    const info = balik ? `<p class="bantu info">Balik modal kalau laku ${ribuan(balik)} porsi sehari. Setelah itu baru untung.</p>` : '';
    if (!mau) return info;
    const hari = hariSebulan(d.hariSeminggu);
    const n = porsiUntukTarget(d, bulanan ? mau / hari : mau);
    const kurang = n - d.laku;
    return `<div class="papan saran">Harus laku<strong>${ribuan(n)} porsi</strong>sehari${bulanan ? `, sekitar ${ribuan(Math.round(n * hari))} porsi sebulan` : ''}</div>
      <p class="bantu info"><b>${kurang > 0 ? `Sekarang laku ${ribuan(d.laku)}, kurang ${ribuan(kurang)} porsi lagi sehari.` : `Sekarang laku ${ribuan(d.laku)}, targetnya sudah tercapai.`}</b> Hitungan ini kalau semua yang laku ${aman(d.menu)} dengan harga ${rp(d.harga)}.</p>${info}`;
  }

  const adaBerkala = () => d.biaya.some((b) => b.jumlah && (b.per === 'minggu' || b.per === 'bulan'));

  const LAYAR = {
    1: {
      judul: () => ['Mau hitung modal jualan apa?', 'Pilih satu menu dulu.'],
      tampil: () => `${KELOMPOK.map((k) => `<h2>${k.nama}</h2><div class="menu" style="--w:${k.warna}">${Object.keys(k.menu).map((m) =>
          `<button type="button" data-menu="${m}" aria-pressed="${!d.menuLain && d.menu === m}">${Gambar.menu(m)}${m}</button>`).join('')}</div>`).join('')}
        <h2>Tidak ada di atas?</h2>
        <div class="menu lebar" style="--w:#dfe3f3"><button type="button" data-aksi="menulain" aria-pressed="${d.menuLain}">${Gambar.menu('lain')}Tulis menu sendiri</button></div>
        ${d.menuLain ? `<div class="jarak"><label for="menu">Nama menunya</label><input id="menu" data-ke="menu" maxlength="30" value="${aman(d.menu)}" placeholder="Contoh: Soto ayam"></div>` : ''}
        <button type="button" class="polos tengah" data-aksi="contoh">Lihat contoh yang sudah terisi</button>
        <div id="pasang"></div>`,
      cek: () => (d.menu.trim() ? '' : d.menuLain ? 'Tulis dulu nama menunya.' : 'Pilih dulu menunya.'),
    },
    2: {
      judul: () => ['Sekali belanja, habis berapa?', `Bahan ${aman(d.menu)} saja. Kira-kira juga boleh.`],
      tampil: () => `${d.belanja.map((b, i) => `<div class="belanja">
          <input data-ke="belanja.${i}.nama" aria-label="Nama bahan ${i + 1}" maxlength="40" value="${aman(b.nama)}" placeholder="Nama bahan">
          ${uang(`belanja.${i}.jumlah`, `Harga ${b.nama || 'bahan ' + (i + 1)}`)}
          <button type="button" class="hapus" data-hapus="${i}" aria-label="Hapus ${aman(b.nama || 'bahan')}">×</button>${maksud(`belanja.${i}.jumlah`)}</div>`).join('')}
        <button type="button" class="polos" data-aksi="tambah">+ Tambah bahan</button>`,
      total: () => ['Total belanja', rp(hitung(d).totalBelanja)],
      cek: () => (hitung(d).totalBelanja ? '' : 'Isi paling sedikit satu harga belanja.'),
    },
    3: {
      judul: () => ['Belanja segitu jadi berapa porsi?', `Dari belanja ${rp(hitung(d).totalBelanja)}, sampai bahannya habis.`],
      tampil: () => `<div class="pajangan">${Gambar.menu(d.menu)}</div>
        ${pencacah('porsi', 'Jumlah porsi', 5)}
        ${pilihan('data-porsi', [20, 30, 50, 100], d.porsi, String)}`,
      total: () => ['Bahan per porsi', d.porsi ? rp(hitung(d).rincian[0].nilai) : '-'],
      cek: () => (d.porsi ? '' : 'Isi dulu jumlah porsinya.'),
    },
    4: {
      judul: () => ['Biaya selain belanja', 'Ini yang sering lupa dihitung. Kosongkan kalau tidak ada.'],
      tampil: () => `<p class="label">Sehari laku berapa porsi?</p><p class="bantu">Gabungan semua menu yang kamu jual</p>
        <div style="margin:10px 0 22px">${pencacah('laku', 'Porsi laku sehari', 5)}</div>
        ${d.biaya.map((b, i) => `<div class="biaya"><div class="nama">${Gambar.biaya(b.id)}<p class="label">${b.nama}${b.bantu ? `<small>${b.bantu}</small>` : ''}</p></div>
          <div class="baris">${uang(`biaya.${i}.jumlah`, b.nama)}
          <select data-ke="biaya.${i}.per" aria-label="${b.nama} dihitung per apa">${Object.keys(PER).map((p) => `<option value="${p}" ${p === b.per ? 'selected' : ''}>${PER[p]}</option>`).join('')}</select></div>${maksud(`biaya.${i}.jumlah`)}</div>`).join('')}
        <div class="biaya" id="hari" ${adaBerkala() ? '' : 'hidden'}><p class="label">Jualan berapa hari seminggu?</p>${pilihan('data-hari', [1, 2, 3, 4, 5, 6, 7], d.hariSeminggu, String)}</div>`,
      total: () => ['Modal per porsi', d.laku ? rp(hitung(d).modal) : '-'],
      cek: () => (d.laku ? '' : 'Isi dulu sehari laku berapa porsi.'),
    },
    5: {
      judul: () => [`<span class="nama-menu">${aman(d.menu)}</span> dijual berapa?`, 'Belum jualan? Isi harga yang kamu mau.'],
      tampil: () => `<div class="pajangan">${Gambar.menu(d.menu)}</div>
        <div class="papan">Harga satu porsi${uang('harga', 'Harga jual satu porsi')}</div>${maksud('harga')}`,
      total: () => ['Modal per porsi', rp(hitung(d).modal)],
      cek: () => (d.harga ? '' : 'Isi dulu harga jualnya.'),
      tombol: 'Lihat hasilnya',
    },
    6: {
      judul: () => [`Modal seporsi <span class="nama-menu">${aman(d.menu)}</span>`, '', rp(hitung(d).modal)],
      tampil: () => {
        const h = hitung(d), upah = d.biaya.find((b) => b.id === 'upah').jumlah;
        const jadi = h.untung > 0 ? `Untung ${rp(h.untung)}` : h.untung < 0 ? `Rugi ${rp(h.untung)}` : 'Pas balik modal';
        const sehari = h.untung ? `<p class="bantu">Laku ${ribuan(d.laku)} porsi menu ini, ${h.untung < 0 ? 'rugi' : 'untung'} sekitar ${rp(h.untungSehari)} sehari.</p>` : '';
        const bagian = h.rincian.filter((r) => r.nilai > 0).map((r) => ({ nama: r.nama, nilai: r.nilai, warna: WARNA[r.id || 'bahan'] }));
        if (h.untung > 0) bagian.push({ nama: 'Untung', nilai: h.untung, warna: WARNA.untung });
        return `<div class="kabar ${h.untung > 0 ? 'untung' : h.untung < 0 ? 'rugi' : ''}">${Gambar.menu(d.menu)}<div>Dijual ${rp(d.harga)}<strong>${jadi}</strong>per porsi</div></div>
          <button type="button" class="polos" data-aksi="ubahharga">Ubah harga jual</button>
          ${sehari}
          ${upah ? '' : '<p class="catatan"><strong>Upahmu belum dihitung.</strong> Angka di atas belum dikurangi bayaran tenagamu sendiri.</p>'}
          <h2>Mau untung berapa per porsi?</h2>
          ${pilihan('data-target', [2000, 3000, 4000, 5000], d.target, ribuan)}
          <div class="papan saran">Jual sekitar<strong>${rp(saranHarga(h.modal, d.target))}</strong></div>
          <h2>${h.untung > 0 ? `Uang ${rp(d.harga)} dari pembeli lari ke mana?` : 'Modalnya dari mana saja?'}</h2>
          <div class="batang" aria-hidden="true">${bagian.map((b) => `<i style="flex:${b.nilai} 0 0;--w:${b.warna}"></i>`).join('')}</div>
          <ul class="rincian">${bagian.map((b) => `<li style="--w:${b.warna}"><span>${b.nama}</span><b>${rp(b.nilai)}</b></li>`).join('')}</ul>
          <button type="button" class="polos tengah" data-aksi="menubaru">Hitung menu lain</button>
          <button type="button" class="polos tengah hapus-semua" data-aksi="ulang">Hapus semua isian</button>
          <div id="pasang"></div>`;
      },
      cek: () => '',
      tombol: 'Hitung target untung',
    },
    7: {
      judul: () => ['Harus laku berapa porsi?', `${aman(d.menu)}, dijual ${rp(d.harga)} per porsi.`],
      tampil: () => `<p class="label">Mau untung berapa?</p>
        <div class="pilihan">${['hari', 'bulan'].map((p) => `<button type="button" data-mauper="${p}" aria-pressed="${p === d.mauPer}">${p === 'hari' ? 'Per hari' : 'Per bulan'}</button>`).join('')}</div>
        <div class="target">${uang(`mau.${d.mauPer}`, `Target untung per ${d.mauPer}`)}${maksud(`mau.${d.mauPer}`)}</div>
        ${d.mauPer === 'bulan' ? `<div class="jarak"><p class="label">Jualan berapa hari seminggu?</p>${pilihan('data-hari', [1, 2, 3, 4, 5, 6, 7], d.hariSeminggu, String)}</div>` : ''}
        <div id="jawabTarget" class="jarak" aria-live="polite">${jawabTarget()}</div>`,
      tombol: 'Kembali ke hasil',
    },
  };

  function segarkanTotal() {
    const t = LAYAR[langkah].total;
    $('total').innerHTML = t ? `<span>${t()[0]}</span><strong>${t()[1]}</strong>` : '';
    const hari = $('hari');
    if (hari) hari.hidden = !adaBerkala();
    if ($('jawabTarget')) $('jawabTarget').innerHTML = jawabTarget();
  }

  function gambar(pindah) {
    const l = LAYAR[langkah];
    const [judul, bantu, angka] = l.judul();
    $('judul').innerHTML = `<h1 tabindex="-1">${judul}${angka ? ` <span class="angka">${angka}</span>` : ''}</h1>${bantu ? `<p class="bantu">${bantu}</p>` : ''}`;
    if (pindah) $('sate').innerHTML = Gambar.sate(Math.min(langkah, 5), langkah < 6);
    isi.innerHTML = l.tampil();
    $('langkah').textContent = langkah < 6 ? `${langkah} dari 5` : langkah === 6 ? 'Hasil' : 'Target';
    $('kembali').hidden = langkah === 1;
    $('lanjut').textContent = l.tombol || 'Lanjut';
    $('pesan').textContent = '';
    segarkanTotal();
    window.Pasang.gambar();
    if (pindah) { window.scrollTo(0, 0); $('judul').firstChild.focus({ preventScroll: true }); }
  }

  // Belanja, porsi, dan harga milik satu menu. Saat menu diganti, isian lama
  // disimpan supaya kembali utuh kalau menu itu dipilih lagi.
  const kunciMenu = () => (d.menuLain ? 'lain' : d.menu);
  function gantiMenu() {
    const kunci = kunciMenu();
    if (d.belanjaUntuk !== kunci) {
      if (d.belanjaUntuk) d.simpanan[d.belanjaUntuk] = { belanja: d.belanja, porsi: d.porsi, harga: d.harga };
      Object.assign(d, d.simpanan[kunci] || { belanja: [], porsi: null, harga: null });
      d.belanjaUntuk = kunci;
    }
    if (!d.belanja.length) d.belanja = (MENU[d.menu] || ['', '', '']).map((nama) => ({ nama, jumlah: null }));
  }

  function siapkan(n) {
    if (n === 2) gantiMenu();
    if (n === 4 && !d.lakuDiubah) d.laku = d.porsi;
  }

  // Langkah disimpan di alamat (#3) supaya tombol kembali di HP berfungsi.
  function bukaDariAlamat() {
    const minta = Math.min(7, Math.max(1, Number(location.hash.slice(1)) || 1));
    let n = 1;
    while (n < minta) { if (LAYAR[n].cek()) break; n++; siapkan(n); }
    langkah = n;
    if (n !== minta) history.replaceState(null, '', '#' + n);
    simpan();
    gambar(true);
  }
  const pergi = (n) => { if (location.hash === '#' + n) bukaDariAlamat(); else location.hash = n; };

  app.addEventListener('submit', (e) => {
    e.preventDefault();
    if (langkah === 7) return pergi(6);
    const salah = LAYAR[langkah].cek();
    if (salah) { $('pesan').textContent = salah; return; }
    pergi(langkah + 1);
  });

  // Di halaman target, tombol "Selesai" di papan ketik HP cukup menutup papan ketik.
  app.addEventListener('keydown', (e) => {
    if (langkah === 7 && e.key === 'Enter' && e.target.dataset.ke) { e.preventDefault(); e.target.blur(); }
  });

  app.addEventListener('input', (e) => {
    const el = e.target, ke = el.dataset.ke;
    if (!ke) return;
    if ('angka' in el.dataset) {
      // Beri titik ribuan tanpa membuat kursor meloncat.
      const kanan = el.value.slice(el.selectionStart).replace(/\D/g, '').length;
      const n = keAngka(el.value);
      taruh(ke, n);
      el.value = ribuan(n);
      let pos = el.value.length;
      for (let sisa = kanan; sisa > 0 && pos > 0; pos--) if (/\d/.test(el.value[pos - 1])) sisa--;
      el.setSelectionRange(pos, pos);
      if (ke === 'laku') d.lakuDiubah = true;
    } else taruh(ke, el.value);
    const jumlahKe = ke.replace(/\.per$/, '.jumlah');
    const m = isi.querySelector(`[data-maksud="${jumlahKe}"]`);
    if (m) {
      const n = ambil(jumlahKe);
      m.hidden = !perluTanya(jumlahKe, n);
      m.textContent = `Maksudnya ${rp((n || 0) * 1000)}? Ketuk untuk ganti`;
    }
    // Tandai ulang pilihan cepat tanpa menggambar ulang, supaya papan ketik HP tidak tertutup.
    if (ke === 'porsi') isi.querySelectorAll('[data-porsi]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.porsi) === d.porsi));
    $('pesan').textContent = '';
    simpan();
    segarkanTotal();
  });

  app.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    const s = t.dataset;
    if (t.id === 'kembali') return pergi(langkah - 1);
    if (s.menu) { d.menu = s.menu; d.menuLain = false; }
    else if (s.porsi) d.porsi = Number(s.porsi);
    else if (s.hapus) d.belanja.splice(Number(s.hapus), 1);
    else if (s.maksud) taruh(s.maksud, ambil(s.maksud) * 1000);
    else if (s.hari) d.hariSeminggu = Number(s.hari);
    else if (s.mauper) d.mauPer = s.mauper;
    else if (s.target) d.target = Number(s.target);
    else if (s.geser) {
      taruh(s.untuk, Math.max(0, (ambil(s.untuk) || 0) + Number(s.geser)) || null);
      if (s.untuk === 'laku') d.lakuDiubah = true;
    } else if (s.aksi === 'tambah') d.belanja.push({ nama: '', jumlah: null });
    else if (s.aksi === 'menulain') { if (!d.menuLain) { d.menu = ''; d.menuLain = true; } }
    else if (s.aksi === 'pasang') return void window.Pasang.mulai();
    else if (s.aksi === 'menubaru') return pergi(1);
    else if (s.aksi === 'ubahharga') return pergi(5);
    else if (s.aksi === 'ulang') {
      if (!confirm('Isian semua menu akan dihapus. Lanjut?')) return;
      d = baru(); simpan(); return pergi(1);
    } else if (s.aksi === 'contoh') {
      if ((d.belanja.some((b) => b.jumlah) || Object.keys(d.simpanan).length) && !confirm('Semua isian kamu akan diganti dengan contoh. Lanjut?')) return;
      d = baru();
      const harga = [120000, 80000, 100000, 40000, 35000, 25000];
      Object.assign(d, { menu: 'Nasi goreng', belanjaUntuk: 'Nasi goreng', porsi: 50, laku: 50, harga: 13000 });
      d.belanja = MENU['Nasi goreng'].map((nama, i) => ({ nama, jumlah: harga[i] }));
      const biaya = { gas: 15000, kemasan: 500, sewa: 300000, upah: 75000 };
      d.biaya.forEach((b) => { b.jumlah = biaya[b.id] || null; });
      simpan(); return pergi(2);
    } else return;
    simpan();
    gambar(false);
    if (s.aksi === 'menulain') $('menu').focus();
    if (s.aksi === 'tambah') [...isi.querySelectorAll('[data-ke$=".nama"]')].pop().focus();
  });

  window.addEventListener('hashchange', bukaDariAlamat);
  bukaDariAlamat();
})();
