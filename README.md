# Dokumentasi SIGAP PKL Tuban

Landing page dokumentasi project (Vite + React) bergaya dokumen PDF dengan tabel progress per fitur.

## Menjalankan
```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil di folder dist/
```

## Mengubah isi
Semua konten ada di **`src/data/content.js`**:
- `meta` : judul, penyusun, instansi, versi, link repo/demo
- `modulFitur` : daftar fitur. Ubah `status` ke `'selesai'` / `'progress'` / `'rencana'` (untuk progress isi `persen`)
- `timeline` : isi `periode` sesuai jadwal PKL
- `hasilAkhir.screenshots` : taruh gambar di `public/screenshots/`, lalu isi `gambar: '/screenshots/nama.png'`

Persentase total, jumlah fitur selesai, dan progress per modul dihitung otomatis.

## Panduan pembeli & tombol Tutorial
Konten panduan ada di **`src/data/panduan.js`**. Tombol Tutorial hanya untuk 6 proses (checkout, pembayaran, unggah bukti transfer, pesanan terjadwal, pelacakan pesanan, chat driver). Isi `videoId` pada tiap panduan hanya dengan ID YouTube yang sudah Anda periksa sendiri; bila kosong, tombol menampilkan langkah tertulis.
