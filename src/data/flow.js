/**
 * Definisi flowchart. Posisi memakai grid (col, row) dan digambar otomatis.
 * type: start | proses | keputusan | selesai | gagal
 * Gunakan \n pada label untuk pindah baris. Edge: [dari, ke, 'label opsional'].
 */

export const flowApproval = {
  id: 'approval',
  judul: 'Flowchart Persetujuan Stand oleh Admin',
  nodes: [
    { id: 'daftar', col: 0, row: 0, type: 'start', label: 'Pedagang\nmendaftar stand' },
    { id: 'tunggu', col: 1, row: 0, type: 'proses', label: 'Status menunggu\n(belum tampil)' },
    { id: 'admin', col: 2, row: 0, type: 'keputusan', label: 'Admin meninjau\nPanel Persetujuan' },
    { id: 'terbit', col: 3, row: 0, type: 'selesai', label: 'Stand terbit\ndi peta publik' },
    { id: 'tolak', col: 2, row: 1, type: 'gagal', label: 'Ditolak\n+ catatan admin' },
  ],
  edges: [
    ['daftar', 'tunggu'],
    ['tunggu', 'admin'],
    ['admin', 'terbit', 'Setujui'],
    ['admin', 'tolak', 'Tolak'],
  ],
  catatan: 'Penambahan stand cabang baru oleh pedagang juga melewati peninjauan admin yang sama.',
};

export const flowPesanan = {
  id: 'pesanan',
  judul: 'Flowchart Alur Pesanan',
  nodes: [
    { id: 'checkout', col: 0, row: 0, type: 'start', label: 'Pembeli\ncheckout' },
    { id: 'konfirmasi', col: 1, row: 0, type: 'proses', label: 'Menunggu\nkonfirmasi' },
    { id: 'proses', col: 2, row: 0, type: 'proses', label: 'Diproses\npedagang' },
    { id: 'metode', col: 3, row: 0, type: 'keputusan', label: 'Metode\npengambilan?' },
    { id: 'siap', col: 4, row: 0, type: 'proses', label: 'Siap diambil' },
    { id: 'ditolak', col: 1, row: 1, type: 'gagal', label: 'Ditolak /\ndibatalkan' },
    { id: 'diantar', col: 3, row: 1, type: 'proses', label: 'Diantar driver' },
    { id: 'selesai', col: 4, row: 1, type: 'selesai', label: 'Selesai' },
    { id: 'persetujuan', col: 0, row: 2, type: 'proses', label: 'Menunggu\npersetujuan penjual' },
    { id: 'terjadwal', col: 1, row: 2, type: 'proses', label: 'Terjadwal' },
  ],
  edges: [
    ['checkout', 'konfirmasi', 'ASAP'],
    ['konfirmasi', 'proses', 'Diterima'],
    ['konfirmasi', 'ditolak', 'Ditolak'],
    ['proses', 'metode'],
    ['metode', 'siap', 'Ambil sendiri'],
    ['metode', 'diantar', 'Antar'],
    ['siap', 'selesai'],
    ['diantar', 'selesai'],
    ['checkout', 'persetujuan', 'Terjadwal'],
    ['persetujuan', 'terjadwal', 'Disetujui'],
    ['terjadwal', 'proses'],
  ],
  catatan: 'Pesanan terjadwal juga dapat ditolak pedagang pada tahap persetujuan. Pesanan yang ditolak atau dibatalkan dapat disertai refund.',
};
