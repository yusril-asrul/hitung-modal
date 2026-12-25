# Hitung Modal Jualan

Aplikasi gratis untuk membantu pedagang kecil menghitung modal per porsi, harga jual, dan target laku.
Dibuat untuk HP, bisa dipasang di layar utama, dan bisa dibuka tanpa internet.

## Yang bisa dihitung

- Modal per porsi dari belanja, gas, kemasan, sewa, dan upah
- Untung atau rugi dari harga jual sekarang
- Saran harga jual
- Harus laku berapa porsi untuk mencapai target untung per hari atau per bulan

## Data pengguna

Isian hanya disimpan di HP pengguna. Tidak ada akun, server data, atau pelacak.
Saat online, aplikasi mengambil huruf dari Google Fonts.

## Menjalankan di komputer

```
python -m http.server 5180
```

Buka `http://localhost:5180`. Mode offline dimatikan di localhost; tambahkan `?uji-pwa` untuk mengujinya.

## Sebelum merilis perubahan

```
node perbarui-versi.js
node --test
```

Perintah pertama wajib. Tanpa itu, HP yang sudah menyimpan aplikasi tidak menerima perubahan.
