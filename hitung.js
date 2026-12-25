// Rumus HPP. Tidak menyentuh tampilan, jadi bisa diuji sendiri (lihat hitung.test.js).
(function (root) {
  const angka = (n) => (Number.isFinite(n) && n > 0 ? n : 0);

  const hariSebulan = (hariSeminggu) => (angka(hariSeminggu) * 52) / 12;

  // Ubah satu biaya menjadi beban per porsi.
  // laku = porsi terjual per hari dari SEMUA menu, karena gas/sewa/upah ditanggung bersama.
  function biayaPerPorsi(biaya, laku, hariSeminggu) {
    const n = angka(biaya.jumlah);
    if (biaya.per === 'porsi') return n;
    if (!angka(laku)) return 0;
    if (biaya.per === 'hari') return n / laku;
    if (!angka(hariSeminggu)) return 0;
    if (biaya.per === 'minggu') return n / hariSeminggu / laku;
    if (biaya.per === 'bulan') return n / hariSebulan(hariSeminggu) / laku;
    throw new Error('Satuan biaya tidak dikenal: ' + biaya.per);
  }

  function hitung(d) {
    const totalBelanja = d.belanja.reduce((t, b) => t + angka(b.jumlah), 0);
    const bahan = angka(d.porsi) ? totalBelanja / d.porsi : 0;
    const rincian = [{ nama: 'Belanja bahan', nilai: bahan }].concat(
      d.biaya.map((b) => ({ id: b.id, nama: b.nama, nilai: biayaPerPorsi(b, d.laku, d.hariSeminggu) }))
    );
    const modal = Math.round(rincian.reduce((t, r) => t + r.nilai, 0));
    const untung = angka(d.harga) - modal;
    return { totalBelanja, rincian, modal, untung, untungSehari: untung * angka(d.laku) };
  }

  // Dibulatkan ke atas ke kelipatan Rp500 supaya gampang kembaliannya.
  function saranHarga(modal, targetUntung) {
    return Math.ceil((modal + angka(targetUntung)) / 500) * 500;
  }

  // Harus laku berapa porsi sehari supaya untung bersih mencapai target sehari.
  // Gas, sewa, dan upah tetap keluar berapa pun yang laku, jadi tidak boleh dikalikan porsi.
  // Hasil null: setiap porsi sudah rugi, berapa pun yang laku tidak akan menutup.
  function porsiUntukTarget(d, targetSehari) {
    const { rincian } = hitung(d);
    const perPorsi = d.biaya.filter((b) => b.per === 'porsi').reduce((t, b) => t + angka(b.jumlah), 0);
    const tetapSehari = d.biaya.filter((b) => b.per !== 'porsi').reduce((t, b) => t + biayaPerPorsi(b, 1, d.hariSeminggu), 0);
    const sisa = angka(d.harga) - rincian[0].nilai - perPorsi;
    if (sisa <= 0) return null;
    // Toleransi kecil supaya sisa pecahan komputer tidak menambah satu porsi.
    return Math.ceil((angka(targetSehari) + tetapSehari) / sisa - 1e-9);
  }

  const api = { hariSebulan, porsiUntukTarget, hitung, biayaPerPorsi, saranHarga };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Hpp = api;
})(typeof window !== 'undefined' ? window : globalThis);
