/**
 * ============================================================
 *  FILE KONTEN DOKUMENTASI  ->  EDIT DI SINI SAJA
 * ============================================================
 *  Status fitur yang valid:
 *    'selesai'   -> tampil centang hijau (verified)
 *    'progress'  -> tampil ikon "Sedang Dikerjakan" + persentase
 *    'rencana'   -> tampil "Direncanakan"
 *
 *  Untuk 'selesai' persentase otomatis 100, untuk 'rencana' otomatis 0.
 *  Untuk 'progress' isi field `persen` (1-99).
 * ============================================================
 */

export const meta = {
  judul: 'SIGAP PKL Tuban',
  subjudul: 'Sistem Pendataan Pedagang Kaki Lima Berbasis Map View',
  deskripsiSingkat:
    'SIGAP PKL Tuban adalah aplikasi web untuk mendata dan memetakan lokasi stand Pedagang Kaki Lima (PKL) di Kabupaten Tuban, Jawa Timur. Pedagang mendaftarkan stand beserta menu dan jam operasionalnya, admin meninjau dan menyetujui data tersebut, lalu stand yang disetujui tampil pada peta publik. Pembeli dapat mencari stand yang sedang buka, memesan untuk diambil atau diantar, membayar lewat transfer, QRIS, atau COD, dan melacak pesanannya. Pengantaran ditangani oleh mitra driver yang terdaftar di sistem. Aplikasi dibangun dengan React, Vite, Leaflet, dan Supabase.',
  repo: '',
  demo: 'https://pendataan-pkl.vercel.app/',
};

export const statistikKode = [
  { label: 'File Komponen React', nilai: '21' },
  { label: 'Baris Kode (src)', nilai: '± 13.900' },
  { label: 'Fungsi Data Layer', nilai: '56' },
  { label: 'Tabel Database', nilai: '7' },
];

export const latarBelakang = [
  'Pendataan PKL di wilayah Kabupaten Tuban umumnya masih dilakukan secara manual sehingga lokasi, jam operasional, dan status legalitas pedagang sulit dipantau.',
  'Di sisi masyarakat, informasi tentang di mana dan kapan PKL berjualan tidak tersedia dalam satu tempat. Pembeli harus mencari sendiri dan sering mendapati stand sudah tutup.',
  'SIGAP PKL Tuban hadir sebagai sistem berbasis peta yang menyatukan kebutuhan tersebut: admin mendapat data terverifikasi, pedagang mendapat etalase digital, dan pembeli mendapat peta stand beserta fitur pemesanan.',
];

export const tujuan = [
  'Mendigitalisasi pendataan titik lokasi stand PKL di Kabupaten Tuban pada peta interaktif.',
  'Menyediakan alur persetujuan (approval) oleh admin sebelum stand tampil ke publik.',
  'Memberi pedagang dashboard untuk mengelola stand, menu, stok, dan pesanan.',
  'Memudahkan pembeli menemukan stand terbuka, memesan (ambil sendiri / antar), dan melacak pesanan.',
  'Menyediakan modul mitra driver untuk pengantaran pesanan.',
];

export const stack = [
  { kategori: 'Frontend', teknologi: 'React 18 + Vite 6', fungsi: 'Antarmuka single-page dan build tool' },
  { kategori: 'Styling', teknologi: 'Tailwind CSS 3', fungsi: 'Utility-first styling, tema warna kustom "tuban"' },
  { kategori: 'Ikon', teknologi: 'lucide-react', fungsi: 'Set ikon antarmuka' },
  { kategori: 'Peta', teknologi: 'Leaflet + MapLibre GL', fungsi: 'Peta interaktif, marker stand, picker lokasi' },
  { kategori: 'Rute', teknologi: 'OSRM (router.project-osrm.org)', fungsi: 'Perhitungan rute navigasi driver' },
  { kategori: 'Database', teknologi: 'Supabase (PostgreSQL)', fungsi: 'Penyimpanan data, dengan fallback lokal bila .env kosong' },
  { kategori: 'Pembayaran', teknologi: 'qrcode', fungsi: 'Pembuatan QR untuk pembayaran QRIS' },
];

export const peran = [
  {
    role: 'Admin',
    akses: 'Meninjau & menyetujui/menolak pedagang, stand, dan driver; melihat data akun.',
    halaman: 'Panel Admin',
  },
  {
    role: 'Pedagang',
    akses: 'Mengelola toko, stand, menu, stok, pesanan, dan pengaturan COD / pesanan terjadwal.',
    halaman: 'Dashboard Pedagang',
  },
  {
    role: 'Pembeli / Pengunjung',
    akses: 'Melihat peta stand, memesan, membayar, melacak pesanan, chat dengan driver.',
    halaman: 'Peta Publik + Pesanan Saya',
  },
  {
    role: 'Driver',
    akses: 'Online/offline, mengambil orderan, navigasi rute, update langkah pengantaran, chat pembeli.',
    halaman: 'Dashboard Driver',
  },
];

/* ----------------------------- FITUR ----------------------------- */

export const modulFitur = [
  {
    kode: 'A',
    nama: 'Peta & Tampilan Pengunjung',
    fitur: [
      {
        nama: 'Peta interaktif stand PKL',
        deskripsi: 'Marker stand pada peta Kabupaten Tuban, hanya stand berstatus disetujui yang tampil.',
        status: 'selesai',
        berkas: 'MapView.jsx',
      },
      {
        nama: 'Filter shift, kategori, dan pencarian',
        deskripsi: 'Filter pagi / siang / malam, kategori usaha, dan kata kunci.',
        status: 'selesai',
        berkas: 'FilterBar.jsx',
      },
      {
        nama: 'Detail stand',
        deskripsi: 'Foto lokasi, jam buka, alamat, menu, tombol WhatsApp, dan petunjuk arah ke Google Maps.',
        status: 'selesai',
        berkas: 'StandDetailModal.jsx',
      },
      {
        nama: 'Status buka/tutup otomatis',
        deskripsi: 'Dihitung dari jam operasional berdasarkan zona waktu WIB.',
        status: 'selesai',
        berkas: 'utils/db.js',
      },
    ],
  },
  {
    kode: 'B',
    nama: 'Akun & Autentikasi',
    fitur: [
      {
        nama: 'Registrasi & login multi-role',
        deskripsi: 'Admin, pedagang, pembeli, dan driver dengan sesi tersimpan di browser.',
        status: 'selesai',
        berkas: 'LoginModal.jsx, RegisterModal.jsx',
      },
      {
        nama: 'Upgrade pembeli menjadi pedagang',
        deskripsi: 'Pembeli dapat mengajukan diri menjadi pedagang tanpa membuat akun baru.',
        status: 'selesai',
        berkas: 'UpgradeToMerchantModal.jsx',
      },
      {
        nama: 'Pendaftaran mitra driver',
        deskripsi: 'Data kendaraan, plat, dan kecamatan, lalu menunggu persetujuan admin.',
        status: 'selesai',
        berkas: 'RegisterDriverModal.jsx',
      },
      {
        nama: 'Keamanan kredensial (hash / Supabase Auth)',
        deskripsi: 'Saat ini kata sandi masih disimpan apa adanya pada kolom password_hash. Perlu hashing atau Supabase Auth.',
        status: 'progress',
        persen: 20,
        berkas: 'utils/db.js, supabase-schema.sql',
      },
    ],
  },
  {
    kode: 'C',
    nama: 'Dashboard Pedagang',
    fitur: [
      {
        nama: 'Banner status verifikasi',
        deskripsi: 'Menampilkan status Menunggu / Terverifikasi / Ditolak beserta catatan admin.',
        status: 'selesai',
        berkas: 'MerchantDashboardView.jsx',
      },
      {
        nama: 'Kelola stand',
        deskripsi: 'Tambah, ubah, hapus stand cabang, ganti foto, pilih titik di peta, dan buka/tutup instan.',
        status: 'selesai',
        berkas: 'AddStandModal.jsx, EditStandModal.jsx, LocationPickerMap.jsx',
      },
      {
        nama: 'Kelola menu & stok',
        deskripsi: 'Nama menu, harga, stok, dan sub-kategori per jenis usaha.',
        status: 'selesai',
        berkas: 'MenuItemManager.jsx',
      },
      {
        nama: 'Pengaturan toko',
        deskripsi: 'Nama usaha, kategori, WhatsApp, izin COD, izin pesanan terjadwal, dan kuota per slot.',
        status: 'selesai',
        berkas: 'MerchantDashboardView.jsx',
      },
      {
        nama: 'Persetujuan pesanan terjadwal & refund',
        deskripsi: 'Pedagang menerima/menolak pesanan terjadwal dan menandai refund.',
        status: 'selesai',
        berkas: 'utils/db.js',
      },
    ],
  },
  {
    kode: 'D',
    nama: 'Pemesanan & Pembayaran',
    fitur: [
      {
        nama: 'Checkout ambil sendiri / antar',
        deskripsi: 'Keranjang, pilihan pickup atau delivery, ongkir, dan lokasi pengantaran.',
        status: 'selesai',
        berkas: 'CheckoutModal.jsx',
      },
      {
        nama: 'Pembayaran transfer, QRIS, dan COD',
        deskripsi: 'QRIS dibuat sebagai QR; COD dinonaktifkan untuk total Rp 100.000 ke atas atau bila ditolak pedagang.',
        status: 'selesai',
        berkas: 'CheckoutModal.jsx',
      },
      {
        nama: 'Unggah bukti transfer',
        deskripsi: 'Pembeli mengunggah struk, pedagang memverifikasi secara manual.',
        status: 'selesai',
        berkas: 'utils/image.js',
      },
      {
        nama: 'Pesanan terjadwal',
        deskripsi: 'Pilih tanggal dan slot waktu dengan validasi kuota per slot.',
        status: 'selesai',
        berkas: 'utils/db.js',
      },
      {
        nama: 'Riwayat & pelacakan pesanan',
        deskripsi: 'Tab pesanan aktif dan riwayat, serta peta pelacakan pesanan.',
        status: 'selesai',
        berkas: 'BuyerOrdersModal.jsx, OrderTrackingMap.jsx',
      },
      {
        nama: 'Live chat pembeli dan driver',
        deskripsi: 'Pesan per pesanan dengan balasan cepat, disimpan di tabel pesanan_chat.',
        status: 'selesai',
        berkas: 'OrderLiveChatModal.jsx',
      },
      {
        nama: 'Notifikasi toast & suara',
        deskripsi: 'Pemberitahuan saat status pesanan berubah atau ada orderan baru.',
        status: 'selesai',
        berkas: 'utils/sound.js, App.jsx',
      },
      {
        nama: 'Verifikasi pembayaran otomatis (payment gateway)',
        deskripsi: 'Saat ini verifikasi masih manual oleh pedagang. Integrasi gateway belum dikerjakan.',
        status: 'rencana',
        berkas: '-',
      },
    ],
  },
  {
    kode: 'E',
    nama: 'Modul Driver',
    fitur: [
      {
        nama: 'Dashboard driver & status online',
        deskripsi: 'Driver dapat online/offline dan lokasinya diperbarui.',
        status: 'selesai',
        berkas: 'DriverDashboardView.jsx',
      },
      {
        nama: 'Daftar orderan & klaim pesanan',
        deskripsi: 'Pool orderan antar; driver wajib menyelesaikan pesanan aktif sebelum mengambil yang baru.',
        status: 'selesai',
        berkas: 'DriverDashboardView.jsx, utils/db.js',
      },
      {
        nama: 'Penugasan driver terdekat otomatis',
        deskripsi: 'Memilih driver online yang tidak sibuk dengan jarak terdekat (rumus Haversine).',
        status: 'selesai',
        berkas: 'utils/db.js, utils/geo.js',
      },
      {
        nama: 'Navigasi rute pengantaran',
        deskripsi: 'Rute dari OSRM ditampilkan di peta, lengkap dengan langkah pengantaran.',
        status: 'selesai',
        berkas: 'DriverNavigationMap.jsx, utils/routing.js',
      },
    ],
  },
  {
    kode: 'F',
    nama: 'Panel Admin',
    fitur: [
      {
        nama: 'Persetujuan pedagang, stand, dan driver',
        deskripsi: 'Setujui atau tolak dengan catatan; stand yang disetujui otomatis tampil di peta publik.',
        status: 'selesai',
        berkas: 'AdminPanel.jsx',
      },
      {
        nama: 'Data pengguna & akun',
        deskripsi: 'Daftar seluruh akun, pengguna, pedagang, dan driver.',
        status: 'selesai',
        berkas: 'AdminPanel.jsx',
      },
      {
        nama: 'Laporan, statistik, dan ekspor data',
        deskripsi: 'Rekap jumlah PKL per kecamatan/kategori dan ekspor PDF/Excel.',
        status: 'rencana',
        berkas: '-',
      },
    ],
  },
  {
    kode: 'G',
    nama: 'Infrastruktur & Kualitas',
    fitur: [
      {
        nama: 'Skema database Supabase',
        deskripsi: '7 tabel (users, pedagang, titik_stand, pengguna, driver, pesanan, pesanan_chat), indeks, dan migrasi akun lama.',
        status: 'selesai',
        berkas: 'supabase-schema.sql',
      },
      {
        nama: 'Fallback lokal tanpa Supabase',
        deskripsi: 'Aplikasi tetap bisa dicoba saat .env belum diisi.',
        status: 'selesai',
        berkas: 'utils/storage.js, utils/supabase.js',
      },
      {
        nama: 'Build produksi',
        deskripsi: 'Hasil build (folder dist) berhasil dibuat dengan Vite.',
        status: 'selesai',
        berkas: 'dist/',
      },
      {
        nama: 'Penyempurnaan detail kecil',
        deskripsi: 'Perapian tampilan dan teks, validasi form, serta perbaikan bug kecil di seluruh halaman.',
        status: 'progress',
        persen: 85,
        berkas: 'src/components/',
      },
      {
        nama: 'Row Level Security per role',
        deskripsi: 'Kebijakan RLS saat ini membuka akses penuh untuk anon. Perlu dibatasi per peran.',
        status: 'progress',
        persen: 30,
        berkas: 'supabase-schema.sql',
      },
      {
        nama: 'Pengujian otomatis',
        deskripsi: 'Belum ada unit test maupun e2e test.',
        status: 'rencana',
        berkas: '-',
      },
      {
        nama: 'Deployment & domain',
        deskripsi: 'Hosting produksi dan domain resmi belum ditetapkan.',
        status: 'rencana',
        berkas: '-',
      },
    ],
  },
];

/* ----------------------------- ALUR ----------------------------- */

export const alurPesanan = [
  { status: 'menunggu_konfirmasi', arti: 'Pesanan masuk, menunggu pedagang mengonfirmasi / memeriksa pembayaran.' },
  { status: 'menunggu_persetujuan_penjual', arti: 'Khusus pesanan terjadwal: menunggu pedagang menyetujui slot.' },
  { status: 'terjadwal', arti: 'Pesanan terjadwal sudah disetujui pada tanggal dan slot tertentu.' },
  { status: 'diproses', arti: 'Pedagang sedang menyiapkan pesanan.' },
  { status: 'siap_diambil', arti: 'Pesanan pickup siap diambil pembeli.' },
  { status: 'diantar', arti: 'Pesanan delivery sedang diantar driver.' },
  { status: 'selesai', arti: 'Pesanan sudah diterima pembeli.' },
  { status: 'ditolak / dibatalkan', arti: 'Pesanan ditolak pedagang atau dibatalkan, dapat disertai refund.' },
];

export const alurApproval = [
  'Calon pedagang mendaftar, akun dan stand otomatis berstatus "menunggu".',
  'Stand berstatus menunggu tidak tampil di peta publik.',
  'Admin meninjau di Panel Persetujuan lalu memilih Setujui atau Tolak.',
  'Jika disetujui, stand langsung terbit di peta publik.',
  'Penambahan stand cabang baru oleh pedagang juga melewati peninjauan admin.',
];

/* ----------------------------- DATABASE ----------------------------- */

export const tabelDb = [
  { nama: 'users', fungsi: 'Akun pusat untuk semua peran (admin, pedagang, pembeli, driver).', kolom: 'id, nama_lengkap, no_hp, email, password_hash, role' },
  { nama: 'pedagang', fungsi: 'Detail toko dan status persetujuan pedagang.', kolom: 'user_id, nama_toko, kategori, kecamatan, status_persetujuan, allow_cod, max_scheduled_per_slot' },
  { nama: 'titik_stand', fungsi: 'Titik lokasi stand pada peta.', kolom: 'pedagang_id, nama_stand, alamat, lat, lng, jadwal, jam_buka, jam_tutup, status_operasional, foto_lokasi' },
  { nama: 'pengguna', fungsi: 'Detail akun pembeli.', kolom: 'user_id, nama_lengkap, no_hp, email, role' },
  { nama: 'driver', fungsi: 'Detail mitra driver dan lokasinya.', kolom: 'user_id, motor, plat, kecamatan, lat, lng, is_online, status_persetujuan' },
  { nama: 'pesanan', fungsi: 'Transaksi pemesanan, item, pembayaran, dan pengantaran.', kolom: 'order_number, stand_id, jenis_pesanan, items (jsonb), total, metode_pembayaran, status_pesanan' },
  { nama: 'pesanan_chat', fungsi: 'Pesan obrolan antara pembeli dan driver per pesanan.', kolom: 'order_id, sender_role, sender_nama, pesan' },
];

export const struktur = [
  ['src/App.jsx', 'Root aplikasi: routing tampilan, filter, state modal, notifikasi'],
  ['src/components/', '21 komponen: peta, modal, dashboard pedagang/driver/admin'],
  ['src/utils/db.js', 'Data layer (56 fungsi): akun, stand, pesanan, driver, chat'],
  ['src/utils/', 'geo, routing (OSRM), storage, image, sound, supabase'],
  ['src/data/seedPkl.js', 'Titik pusat Tuban, kategori, dan data awal'],
  ['supabase-schema.sql', 'Skema database lengkap, indeks, dan kebijakan RLS'],
];

/* ----------------------------- TIMELINE ----------------------------- */
/* Isi `periode` sesuai jadwal PKL Anda. Status mengikuti kondisi kode. */

export const timeline = [
  { tahap: 'Analisis kebutuhan & perancangan', periode: '[isi periode]', status: 'selesai', hasil: 'Daftar peran, alur persetujuan, rancangan tabel' },
  { tahap: 'Peta publik & pendataan stand', periode: '[isi periode]', status: 'selesai', hasil: 'Peta, filter, detail stand, form pendaftaran' },
  { tahap: 'Integrasi database & alur persetujuan', periode: '[isi periode]', status: 'selesai', hasil: 'Skema Supabase, panel admin, dashboard pedagang' },
  { tahap: 'Pemesanan, pembayaran & driver', periode: '[isi periode]', status: 'selesai', hasil: 'Checkout, QRIS/COD, modul driver, live chat' },
  { tahap: 'Penyempurnaan detail, keamanan & pengujian', periode: '[isi periode]', status: 'progress', persen: 40, hasil: 'Perapian detail kecil, hashing sandi, RLS per role, pengujian' },
  { tahap: 'Deployment & serah terima', periode: '[isi periode]', status: 'rencana', hasil: 'Hosting, domain, dokumen akhir' },
];

/* ----------------------------- HASIL AKHIR ----------------------------- */
/* `gambar`: letakkan file di folder public/screenshots lalu isi, contoh '/screenshots/peta.png' */

export const hasilAkhir = {
  ringkasan:
    'Hasil akhir berupa aplikasi web SIGAP PKL Tuban yang dapat dijalankan secara lokal maupun di-build untuk produksi. Seluruh alur utama (pendataan, persetujuan, pemesanan, pengantaran) sudah berfungsi; sisanya adalah penguatan keamanan, pelaporan, dan deployment.',
  luaran: [
    { item: 'Aplikasi web (source code Vite + React)', status: 'selesai' },
    { item: 'Skema database Supabase (supabase-schema.sql)', status: 'selesai' },
    { item: 'Build produksi (folder dist)', status: 'selesai' },
    { item: 'README dan panduan konfigurasi', status: 'selesai' },
    { item: 'Dokumentasi project (halaman ini)', status: 'selesai' },
    { item: 'Laporan akhir PKL', status: 'rencana' },
  ],
  screenshots: [
    { judul: 'Tampilan Utama', gambar: 'screenshots/01-tampilan-utama.jpg' },
    { judul: 'Dashboard Pedagang', gambar: 'screenshots/02-dashboard-pedagang.jpg' },
    { judul: 'Dashboard Driver', gambar: 'screenshots/03-dashboard-driver.jpg' },
    { judul: 'Popup Buat Akun', gambar: 'screenshots/04-buat-akun.jpg' },
    { judul: 'Dashboard Admin', gambar: 'screenshots/05-dashboard-admin.jpg' },
    { judul: 'Tampilan Checkout Pesanan', gambar: 'screenshots/06-checkout-pesanan.jpg' },
  ],
};

export const akunDemo = [
  { role: 'Admin', nama: 'Administrator Tuban', tujuan: 'Meninjau dan menyetujui pedagang, stand, dan driver' },
  { role: 'Pedagang', nama: 'Seto Horeg (Nasi Goreng Lamongan)', tujuan: 'Mengelola stand, menu, dan pesanan masuk' },
  { role: 'Pembeli', nama: 'Hidayat', tujuan: 'Memesan menu dan melacak pesanan' },
  { role: 'Driver', nama: 'Ganjar', tujuan: 'Menerima dan mengantar orderan' },
];

export const catatan = [
  { tipe: 'Prioritas tinggi', teks: 'Ganti penyimpanan sandi menjadi hash (atau Supabase Auth) dan batasi RLS per peran sebelum dipakai publik.' },
  { tipe: 'Pengembangan', teks: 'Tambahkan laporan/ekspor data dan verifikasi pembayaran otomatis.' },
  { tipe: 'Sedang berjalan', teks: 'Pencarian dan perbaikan bug masih berlangsung. Video tutorial belum tersedia dan akan ditambahkan setelah perbaikan selesai.' },
  { tipe: 'Kualitas', teks: 'Tambahkan pengujian otomatis untuk fungsi inti di utils/db.js (jam operasional, validasi slot, penugasan driver).' },
];

/* ----------------------------- STATUS BUG ----------------------------- */
/* Ubah `aktif` ke false bila fase perbaikan bug sudah selesai. `persen` mengikuti tahap timeline. */
export const statusBug = {
  aktif: true,
  judul: 'Masih dalam proses pencarian dan perbaikan bug',
  isi: 'Seluruh alur utama sudah berfungsi, namun aplikasi masih diuji untuk menemukan bug. Tampilan dan langkah pada panduan dapat berubah seiring perbaikan. Video tutorial akan dibuat setelah fase ini selesai.',
  fokus: [
    'Pengujian alur pemesanan, pembayaran, dan pengantaran',
    'Perapian detail kecil pada tampilan',
    'Penguatan keamanan: hashing sandi dan pembatasan RLS per peran',
  ],
};
