const YT = 'https://www.youtube.com/watch?v=';

export const stackLinks = {
  'React 18 + Vite 6': { docs: 'https://react.dev/learn', tutorial: { url: YT + 'yOIO5h3ENIw' } },
  'Tailwind CSS 3': { docs: 'https://tailwindcss.com/docs', tutorial: { url: YT + 'lCxcTsOHrjo' } },
  'lucide-react': { docs: 'https://lucide.dev/guide/packages/lucide-react', tutorial: { q: 'lucide react icons tutorial' } },
  'Leaflet + MapLibre GL': { docs: 'https://leafletjs.com/reference.html', tutorial: { url: YT + 'dG4FuvQY1kY' } },
  'OSRM (router.project-osrm.org)': { docs: 'https://project-osrm.org/docs/v5.24.0/api/', tutorial: { q: 'OSRM routing API leaflet tutorial' } },
  'Supabase (PostgreSQL)': { docs: 'https://supabase.com/docs', tutorial: { url: YT + 'TjwC-RFbfFA' } },
  qrcode: { docs: 'https://www.npmjs.com/package/qrcode', tutorial: { q: 'qrcode npm generate QR code JavaScript tutorial' } },
};

export const modulLinks = {
  A: { docs: 'https://leafletjs.com/reference.html', kw: 'React Leaflet peta', url: YT + '2R_5wRHpOfg' },
  B: { docs: 'https://supabase.com/docs/guides/auth', kw: 'Supabase Auth login register', url: YT + 'Ufx6fdRMxjU' },
  C: { docs: 'https://react.dev/learn/managing-state', kw: 'React dashboard CRUD Supabase' },
  D: { docs: 'https://qris.id', kw: 'React checkout keranjang pembayaran' },
  E: { docs: 'https://project-osrm.org/docs/v5.24.0/api/', kw: 'driver navigasi rute Leaflet OSRM' },
  F: { docs: 'https://supabase.com/docs/guides/database/postgres/row-level-security', kw: 'React admin panel approval Supabase' },
  G: { docs: 'https://supabase.com/docs/guides/database', kw: 'Supabase Vite React' },
};

export const featureOverride = {
  'Row Level Security per role': { url: YT + 'Ow_Uzedfohk', docs: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
  'Skema database Supabase': { url: YT + 'TjwC-RFbfFA', docs: 'https://supabase.com/docs/guides/database/tables' },
  'Fallback lokal tanpa Supabase': { docs: 'https://supabase.com/docs/guides/getting-started/quickstarts/reactjs' },
  'Build produksi': { docs: 'https://vite.dev/guide/build.html' },
  'Deployment & domain': { docs: 'https://vite.dev/guide/static-deploy.html' },
  'Live chat pembeli dan driver': { docs: 'https://supabase.com/docs/guides/realtime' },
  'Unggah bukti transfer': { docs: 'https://supabase.com/docs/guides/storage' },
  'Notifikasi toast & suara': { docs: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API' },
  'Pembayaran transfer, QRIS, dan COD': { docs: 'https://qris.id' },
  'Navigasi rute pengantaran': { docs: 'https://project-osrm.org/docs/v5.24.0/api/#route-service' },
  'Keamanan kredensial (hash / Supabase Auth)': { docs: 'https://supabase.com/docs/guides/auth/passwords' },
};

export const peranLinks = {
  Admin: { q: 'tutorial panel admin approval React Supabase', docs: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
  Pedagang: { q: 'tutorial dashboard penjual React kelola menu stok', docs: 'https://react.dev/learn/managing-state' },
  'Pembeli / Pengunjung': { q: 'tutorial peta interaktif React Leaflet pemesanan online', docs: 'https://leafletjs.com/examples.html' },
  Driver: { q: 'tutorial aplikasi driver navigasi rute Leaflet OSRM', docs: 'https://project-osrm.org/docs/v5.24.0/api/' },
};

export const strukturLinks = {
  'src/App.jsx': 'https://react.dev/learn/thinking-in-react',
  'src/components/': 'https://react.dev/learn/your-first-component',
  'src/utils/db.js': 'https://supabase.com/docs/reference/javascript/introduction',
  'src/utils/': 'https://vite.dev/guide/features.html',
  'src/data/seedPkl.js': 'https://leafletjs.com/examples/quick-start/',
  'supabase-schema.sql': 'https://supabase.com/docs/guides/database/tables',
};

export const luaranLinks = {
  'Aplikasi web (source code Vite + React)': { docs: 'https://vite.dev/guide/', q: 'tutorial Vite React project setup' },
  'Skema database Supabase (supabase-schema.sql)': { docs: 'https://supabase.com/docs/guides/database/tables', url: YT + 'TjwC-RFbfFA' },
  'Build produksi (folder dist)': { docs: 'https://vite.dev/guide/build.html', q: 'vite build production deploy tutorial' },
  'README dan panduan konfigurasi': { docs: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes', q: 'cara menulis README.md GitHub yang baik' },
  'Dokumentasi project (halaman ini)': { docs: '#ringkasan', q: 'cara membuat dokumentasi project software' },
  'Laporan akhir PKL': { docs: '#timeline', q: 'cara menulis laporan akhir PKL' },
};

export const timelineAnchor = ['pendahuluan', 'fitur', 'fitur', 'fitur', 'catatan', 'hasil'];

export const resources = [
  ['React', 'https://react.dev'],
  ['Vite', 'https://vite.dev'],
  ['Tailwind CSS', 'https://tailwindcss.com'],
  ['Lucide', 'https://lucide.dev'],
  ['Leaflet', 'https://leafletjs.com'],
  ['MapLibre GL', 'https://maplibre.org'],
  ['OSRM', 'https://project-osrm.org'],
  ['Supabase', 'https://supabase.com'],
  ['PostgreSQL', 'https://www.postgresql.org'],
  ['QRIS', 'https://qris.id'],
];

const base = import.meta.env.BASE_URL;
export const APP_URL = 'https://pendataan-pkl.vercel.app/';
export const modulHash = { A: 'peta', B: 'daftar', C: 'dashboard', D: 'pesanan', E: 'driver', F: 'admin' };
export const featureHash = {
  'Filter shift, kategori, dan pencarian': 'peta',
  'Registrasi & login multi-role': 'login',
  'Upgrade pembeli menjadi pedagang': 'jadi-pedagang',
  'Pendaftaran mitra driver': 'daftar-driver',
  'Checkout ambil sendiri / antar': 'peta',
  'Riwayat & pelacakan pesanan': 'riwayat',
};
export const modulShot = Object.fromEntries(
  Object.entries(modulHash).map(([k, h]) => [k, { href: `${APP_URL}#${h}`, title: 'Buka fitur di aplikasi' }])
);

export const featureTutorial = {
  'Peta interaktif stand PKL': 'DP1SJ9FbM7o',
  'Filter shift, kategori, dan pencarian': 'KK4jYgZgE0k',
  'Registrasi & login multi-role': '4peykAfuhO0',
  'Upgrade pembeli menjadi pedagang': 'PlqCsr27P4I',
  'Pendaftaran mitra driver': 'eyKtF7gbxSQ',
  'Kelola stand': 'FE4-N3ETMlE',
  'Kelola menu & stok': '03Ap-2QoFpI',
  'Pengaturan toko': 'fcMtx0eonTg',
  'Persetujuan pesanan terjadwal & refund': 'GT-qRMXPgMI',
  'Checkout ambil sendiri / antar': 'uzHmOXnACuo',
  'Pembayaran transfer, QRIS, dan COD': 'UfU0_1Uof0E',
  'Unggah bukti transfer': 'AzZCuqmq4DQ',
  'Pesanan terjadwal': '2Vk_gCaRa1o',
  'Riwayat & pelacakan pesanan': '_cWxu1LUoEk',
  'Live chat pembeli dan driver': 'j0kysp7Q_Iw',
  'Dashboard driver & status online': 'iT1wvTS6Q98',
  'Daftar orderan & klaim pesanan': 'gdDHTMuwhCE',
  'Navigasi rute pengantaran': 'UiniisrsAso',
  'Persetujuan pedagang, stand, dan driver': 'relnQI5k4e8',
  'Data pengguna & akun': 'cWI9MFDMpgo',
  'Laporan, statistik, dan ekspor data': 'gwVmpY5Wh-w',
};

export const hiddenModul = ['G'];
export const hiddenFitur = ['Notifikasi toast & suara', 'Banner status verifikasi', 'Status buka/tutup otomatis'];
