/**
 * ============================================================
 *  PANDUAN PEMBELI  ->  EDIT DI SINI
 * ============================================================
 *  Isi file ini hanya berorientasi pada pengguna (pembeli).
 *  Jangan menambahkan detail teknis, database, atau kredensial.
 *
 *  `tutorials` : panduan langkah demi langkah. Hanya 6 proses yang
 *                memang butuhkan panduan yang punya tombol Tutorial.
 *                Kunci objek = nama fitur di content.js (modulFitur).
 *  `videoId`   : OPSIONAL. Isi dengan ID video YouTube yang sudah Anda
 *                periksa sendiri dan benar-benar menjelaskan fitur tsb.
 *                Bila kosong, tombol hanya menampilkan langkah tertulis.
 * ============================================================
 */

export const tutorials = {
  'Checkout ambil sendiri / antar': {
    judul: 'Checkout pesanan',
    ringkas: 'Dari memilih menu sampai pesanan terkirim ke pedagang.',
    videoId: '',
    langkah: [
      'Buka peta, pilih stand, lalu buka detail stand untuk melihat daftar menu.',
      'Tambahkan menu yang diinginkan ke keranjang, lalu buka keranjang dan pilih Checkout.',
      'Pilih metode pengambilan: Pesan Antar (diantar driver, ada ongkir) atau Ambil Sendiri (gratis ongkir).',
      'Pilih waktu pesanan: ASAP (langsung diproses saat toko buka) atau Jadwalkan Pengantaran.',
      'Isi Informasi Pemesan: nama lengkap dan nomor WhatsApp/HP.',
      'Untuk Pesan Antar, isi alamat pengantaran (tombol “Ambil GPS Saya” membantu) dan tambahkan patokan rumah.',
      'Tambahkan catatan untuk pedagang atau driver bila perlu, misalnya permintaan khusus pada menu.',
      'Periksa Ringkasan Menu dan total, pilih metode pembayaran, lalu selesaikan checkout.',
    ],
    tips: 'Pesanan masuk ke pedagang setelah checkout selesai. Pantau perkembangannya di Pesanan Saya.',
  },

  'Pembayaran transfer, QRIS, dan COD': {
    judul: 'Memilih metode pembayaran',
    ringkas: 'Perbedaan QRIS, transfer, dan COD serta cara mengikuti instruksinya.',
    videoId: '',
    langkah: [
      'Pada tahap pembayaran di Checkout, pilih salah satu metode: QRIS, Transfer, atau COD.',
      'QRIS: kode QR akan ditampilkan. Pindai dengan aplikasi pembayaran Anda, lalu pastikan nominal sesuai total pesanan.',
      'Transfer: ikuti instruksi pembayaran yang tampil, transfer sesuai total, lalu simpan struk untuk diunggah sebagai bukti.',
      'COD (bayar di tempat): pilih bila tersedia, lalu siapkan uang pas saat pesanan tiba atau diambil.',
      'Selesaikan checkout dan tunggu konfirmasi dari pedagang.',
    ],
    tips: 'COD tidak tersedia untuk total Rp 100.000 ke atas, atau bila pedagang tidak mengizinkan COD. Untuk Ambil Sendiri, transfer wajib dilakukan lebih dulu.',
  },

  'Unggah bukti transfer': {
    judul: 'Mengunggah bukti transfer',
    ringkas: 'Agar pembayaran transfer Anda dapat diperiksa pedagang.',
    videoId: '',
    langkah: [
      'Lakukan transfer sesuai total pesanan, lalu simpan struk atau tangkapan layar bukti transfer.',
      'Pada langkah pembayaran transfer, pilih unggah bukti dan pilih foto struk dari galeri atau kamera.',
      'Pastikan foto jelas: nominal, tanggal, dan status berhasil terbaca penuh dan tidak terpotong.',
      'Kirim bukti bersama pesanan Anda.',
      'Tunggu pedagang memeriksa pembayaran. Status pesanan akan berubah setelah dikonfirmasi.',
    ],
    tips: 'Pembayaran diperiksa manual oleh pedagang, jadi konfirmasi bisa memerlukan sedikit waktu.',
  },

  'Pesanan terjadwal': {
    judul: 'Memesan untuk waktu tertentu',
    ringkas: 'Memilih tanggal dan slot waktu pemesanan.',
    videoId: '',
    langkah: [
      'Di Checkout, pada bagian waktu pesanan pilih Jadwalkan Pengantaran (bukan ASAP).',
      'Pilih tanggal pesanan.',
      'Pilih slot waktu yang tersedia sesuai jam operasional stand.',
      'Lengkapi data pemesan dan metode pembayaran, lalu selesaikan checkout.',
      'Tunggu pedagang menyetujui jadwal. Setelah disetujui, pesanan berstatus Terjadwal.',
    ],
    tips: 'Setiap slot memiliki kuota. Bila slot penuh atau tidak tersedia, pilih slot atau tanggal lain. Pedagang dapat menolak pesanan terjadwal; lihat bagian “Jika pesanan ditolak atau dibatalkan”.',
  },

  'Riwayat & pelacakan pesanan': {
    judul: 'Melacak pesanan',
    ringkas: 'Melihat status pesanan dan memantau pengantaran.',
    videoId: '',
    langkah: [
      'Buka Pesanan Saya di bagian atas halaman untuk melihat pesanan yang sedang berjalan.',
      'Pilih pesanan untuk melihat statusnya. Arti setiap status dijelaskan pada bagian “Memahami status pesanan”.',
      'Untuk pesanan antar, buka peta pelacakan untuk memantau posisi pengantaran.',
      'Buka Riwayat untuk melihat pesanan yang sudah selesai, ditolak, atau dibatalkan.',
    ],
    tips: 'Peta pelacakan hanya relevan untuk pesanan antar. Pesanan Ambil Sendiri cukup dipantau lewat status “Siap diambil”.',
  },

  'Live chat pembeli dan driver': {
    judul: 'Menghubungi driver lewat chat',
    ringkas: 'Untuk menyampaikan hal terkait pesanan yang sedang diantar.',
    videoId: '',
    langkah: [
      'Buka Pesanan Saya dan pilih pesanan antar yang bersangkutan.',
      'Buka chat pesanan tersebut.',
      'Tulis pesan, misalnya patokan lokasi atau perubahan kecil, atau gunakan balasan cepat yang tersedia.',
      'Kirim, lalu tunggu balasan driver pada chat yang sama.',
    ],
    tips: 'Chat berlaku per pesanan dan ditujukan untuk pesanan yang diantar driver. Untuk pertanyaan seputar menu atau stok, hubungi pedagang lewat tombol WhatsApp pada detail stand.',
  },
};

/* ------------------------ Informasi singkat (tanpa tombol tutorial) ------------------------ */

export const cariStand = [
  {
    judul: 'Mencari stand',
    isi: 'Ketik nama stand, pedagang, atau menu pada kolom pencarian di atas peta. Anda juga bisa memilih kategori usaha lewat menu “Semua Kategori”.',
  },
  {
    judul: 'Berdasarkan lokasi',
    isi: 'Setiap stand ditandai pin pada peta Kabupaten Tuban. Gunakan “Lokasi Saya” untuk melihat posisi Anda, “Pusat Tuban” untuk kembali ke tengah kota, atau “Lihat List Stand” untuk melihat daftar stand.',
  },
  {
    judul: 'Mengetahui stand yang buka',
    isi: 'Pilih filter jadwal Pagi, Siang, atau Malam / Dini Hari; shift yang sedang berjalan diberi label “Saat ini”. Status buka atau tutup stand dihitung otomatis dari jam operasionalnya (WIB). Cek juga jam buka pada detail stand.',
  },
  {
    judul: 'Detail stand dan menu',
    isi: 'Klik pin atau stand pada daftar untuk membuka detail: foto lokasi, jam buka, alamat, daftar menu, tombol WhatsApp pedagang, dan petunjuk arah ke Google Maps.',
  },
];

export const metodePengambilan = [
  {
    metode: 'Pesan Antar',
    cara: 'Pesanan diantar driver ke alamat Anda.',
    biaya: 'Ada ongkos kirim (tertera pada saat checkout).',
    catatan: 'Isi alamat dengan jelas dan tambahkan patokan. Pesanan dapat dipantau di peta dan dihubungi lewat chat.',
  },
  {
    metode: 'Ambil Sendiri',
    cara: 'Anda datang ke stand setelah pesanan siap.',
    biaya: 'Gratis ongkir.',
    catatan: 'Pembayaran transfer dilakukan lebih dulu. Datang saat status pesanan “Siap diambil”.',
  },
];

/* Status pesanan dalam bahasa pembeli. Kunci `status` mengikuti alurPesanan di content.js. */
export const statusPembeli = [
  { status: 'menunggu_konfirmasi', label: 'Menunggu konfirmasi', arti: 'Pesanan sudah masuk dan menunggu pedagang memeriksa pesanan serta pembayaran.', anda: 'Tunggu. Pastikan bukti transfer sudah terunggah bila membayar lewat transfer.' },
  { status: 'menunggu_persetujuan_penjual', label: 'Menunggu persetujuan penjual', arti: 'Khusus pesanan terjadwal: pedagang sedang memeriksa tanggal dan slot yang Anda pilih.', anda: 'Tunggu keputusan pedagang.' },
  { status: 'terjadwal', label: 'Terjadwal', arti: 'Jadwal disetujui pedagang.', anda: 'Siap pada tanggal dan slot yang dipilih.' },
  { status: 'diproses', label: 'Diproses', arti: 'Pedagang sedang menyiapkan pesanan.', anda: 'Tidak ada yang perlu dilakukan.' },
  { status: 'siap_diambil', label: 'Siap diambil', arti: 'Pesanan Ambil Sendiri sudah siap.', anda: 'Datang ke stand untuk mengambil pesanan.' },
  { status: 'diantar', label: 'Diantar', arti: 'Pesanan antar sedang dalam perjalanan bersama driver.', anda: 'Pantau di peta pelacakan; hubungi driver lewat chat bila perlu.' },
  { status: 'selesai', label: 'Selesai', arti: 'Pesanan sudah Anda terima.', anda: 'Pesanan tercatat di Riwayat.' },
  { status: 'ditolak / dibatalkan', label: 'Ditolak / dibatalkan', arti: 'Pesanan tidak dilanjutkan oleh pedagang, atau dibatalkan.', anda: 'Lihat penjelasan di bawah.' },
];

export const jikaDitolak = [
  'Buka Pesanan Saya atau Riwayat untuk melihat status terakhir pesanan.',
  'Pesanan dapat ditolak oleh pedagang, atau dibatalkan. Untuk mengetahui alasannya, hubungi pedagang lewat tombol WhatsApp pada detail stand.',
  'Anda dapat membuat pesanan baru: pilih menu lain, ganti metode pengambilan, atau pilih slot waktu berbeda.',
  'Bila Anda sudah membayar, pesanan yang ditolak atau dibatalkan dapat disertai refund yang ditandai oleh pedagang. Hubungi pedagang lewat WhatsApp pada detail stand untuk memastikan prosesnya.',
];
