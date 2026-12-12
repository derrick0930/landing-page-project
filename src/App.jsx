import React, { useEffect, useMemo, useState } from 'react';
import { BadgeCheck, ExternalLink, Github, Menu, X } from 'lucide-react';
import {
  meta, statistikKode, latarBelakang, tujuan, stack, peran, modulFitur, alurPesanan, alurApproval,
  tabelDb, struktur, timeline, hasilAkhir, akunDemo, catatan,
} from './data/content.js';
import { Section } from './components/Section.jsx';
import { FeatureTable } from './components/FeatureTable.jsx';
import { StatusBadge, Bar, persenOf } from './components/Status.jsx';

const NAV = [
  ['ringkasan', 'Ringkasan Progress'],
  ['pendahuluan', 'Pendahuluan'],
  ['teknologi', 'Teknologi'],
  ['peran', 'Peran Pengguna'],
  ['fitur', 'Progress per Fitur'],
  ['alur', 'Alur Sistem'],
  ['database', 'Database & Struktur'],
  ['timeline', 'Timeline'],
  ['hasil', 'Hasil Akhir'],
  ['catatan', 'Catatan & Rencana'],
];

function useActiveSection() {
  const [active, setActive] = useState(NAV[0][0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' }
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export function App() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  const stats = useMemo(() => {
    const all = modulFitur.flatMap((m) => m.fitur);
    const selesai = all.filter((f) => f.status === 'selesai').length;
    const progress = all.filter((f) => f.status === 'progress').length;
    const rencana = all.filter((f) => f.status === 'rencana').length;
    const total = Math.round(all.reduce((s, f) => s + persenOf(f), 0) / all.length);
    const perModul = modulFitur.map((m) => ({
      kode: m.kode,
      nama: m.nama,
      jumlah: m.fitur.length,
      selesai: m.fitur.filter((f) => f.status === 'selesai').length,
      persen: Math.round(m.fitur.reduce((s, f) => s + persenOf(f), 0) / m.fitur.length),
    }));
    return { all: all.length, selesai, progress, rencana, total, perModul };
  }, []);

  return (
    <div className="layout">
      <header className="topbar no-print">
        <button className="icon-btn" onClick={() => setOpen(!open)} aria-label="Buka menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <strong>SIGAP PKL Tuban</strong>
      </header>

      <aside className={`side no-print ${open ? 'side-open' : ''}`}>
        <div className="brand">
          <strong>SIGAP PKL Tuban</strong>
          <small>Dokumentasi project</small>
        </div>
        <nav>
          {NAV.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'on' : ''}
              onClick={() => setOpen(false)}
            >
              <span>{i + 1}.</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="side-foot">
          Progress total: <b>{stats.total}%</b>
          <Bar value={stats.total} status="progress" />
        </div>
      </aside>

      <main className="main">
        {/* ------------------------ COVER ------------------------ */}
        <div className="paper cover">
          <div className="cover-top">
            <span className="tag">Dokumentasi Project</span>
          </div>
          <h1>{meta.judul}</h1>
          <p className="sub">{meta.subjudul}</p>
          <p className="lead">{meta.deskripsiSingkat}</p>


          <div className="links no-print">
            {meta.repo && <a className="btn btn-ghost" href={meta.repo}><Github size={16} /> Repository</a>}
            {meta.demo && <a className="btn btn-ghost" href={meta.demo}><ExternalLink size={16} /> Demo</a>}
          </div>
        </div>

        {/* ------------------------ 1. RINGKASAN ------------------------ */}
        <div className="paper">
          <Section id="ringkasan" no="1" title="Ringkasan Progress">
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th>Total Progress</th><th>Fitur Selesai</th><th>Sedang Dikerjakan</th><th>Direncanakan</th></tr></thead>
                <tbody><tr>
                  <td className="center strong">{stats.total}%</td>
                  <td className="center">{stats.selesai} dari {stats.all}</td>
                  <td className="center">{stats.progress}</td>
                  <td className="center">{stats.rencana}</td>
                </tr></tbody>
              </table>
            </div>

            <h3>1.1 Progress per Modul</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th style={{ width: 44 }}>Kode</th><th>Modul</th><th style={{ width: 110 }}>Selesai</th><th style={{ width: 220 }}>Progres</th><th style={{ width: 110 }}>Status</th></tr>
                </thead>
                <tbody>
                  {stats.perModul.map((m) => {
                    const st = m.persen === 100 ? 'selesai' : m.persen === 0 ? 'rencana' : 'progress';
                    return (
                      <tr key={m.kode}>
                        <td className="center">{m.kode}</td>
                        <td className="strong">{m.nama}</td>
                        <td className="center">{m.selesai} / {m.jumlah}</td>
                        <td><div className="pct"><Bar value={m.persen} status={st} /><span>{m.persen}%</span></div></td>
                        <td><StatusBadge status={st} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <h3>1.2 Statistik Kode</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr>{statistikKode.map((s) => <th key={s.label}>{s.label}</th>)}</tr></thead>
                <tbody><tr>{statistikKode.map((s) => <td key={s.label} className="center strong">{s.nilai}</td>)}</tr></tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 2. PENDAHULUAN ------------------------ */}
        <div className="paper">
          <Section id="pendahuluan" no="2" title="Pendahuluan">
            <h3>2.1 Latar Belakang</h3>
            {latarBelakang.map((t) => <p key={t}>{t}</p>)}
            <h3>2.2 Tujuan</h3>
            <ol className="num">{tujuan.map((t) => <li key={t}>{t}</li>)}</ol>
          </Section>
        </div>

        {/* ------------------------ 3. TEKNOLOGI ------------------------ */}
        <div className="paper">
          <Section id="teknologi" no="3" title="Teknologi yang Digunakan">
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th>Kategori</th><th>Teknologi</th><th>Fungsi</th></tr></thead>
                <tbody>
                  {stack.map((s, i) => (
                    <tr key={s.teknologi}><td className="center">{i + 1}</td><td className="strong">{s.kategori}</td><td>{s.teknologi}</td><td>{s.fungsi}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 4. PERAN ------------------------ */}
        <div className="paper">
          <Section id="peran" no="4" title="Peran Pengguna">
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th>Peran</th><th>Hak Akses</th><th>Halaman Utama</th></tr></thead>
                <tbody>
                  {peran.map((p, i) => (
                    <tr key={p.role}><td className="center">{i + 1}</td><td className="strong">{p.role}</td><td>{p.akses}</td><td>{p.halaman}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 5. FITUR ------------------------ */}
        <div className="paper">
          <Section id="fitur" no="5" title="Progress per Fitur">
            <p>
              Tabel berikut mencatat status setiap fitur. Fitur yang telah selesai ditandai dengan ikon
              centang terverifikasi <BadgeCheck size={15} className="verified inline" />.
            </p>
            <FeatureTable />
          </Section>
        </div>

        {/* ------------------------ 6. ALUR ------------------------ */}
        <div className="paper">
          <Section id="alur" no="6" title="Alur Sistem">
            <h3>6.1 Alur Persetujuan Admin</h3>
            <ol className="steps">{alurApproval.map((t) => <li key={t}>{t}</li>)}</ol>
            <h3>6.2 Status Pesanan</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th>Status</th><th>Arti</th></tr></thead>
                <tbody>
                  {alurPesanan.map((a, i) => (
                    <tr key={a.status}><td className="center">{i + 1}</td><td className="mono strong">{a.status}</td><td>{a.arti}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 7. DATABASE ------------------------ */}
        <div className="paper">
          <Section id="database" no="7" title="Database & Struktur Kode">
            <h3>7.1 Tabel Database</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th>Tabel</th><th>Fungsi</th><th>Kolom Utama</th></tr></thead>
                <tbody>
                  {tabelDb.map((t, i) => (
                    <tr key={t.nama}><td className="center">{i + 1}</td><td className="mono strong">{t.nama}</td><td>{t.fungsi}</td><td className="mono small">{t.kolom}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>7.2 Struktur Folder</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th>Lokasi</th><th>Keterangan</th></tr></thead>
                <tbody>
                  {struktur.map(([a, b]) => (
                    <tr key={a}><td className="mono strong">{a}</td><td>{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 8. TIMELINE ------------------------ */}
        <div className="paper">
          <Section id="timeline" no="8" title="Timeline Pengerjaan">
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th>Tahap</th><th>Periode</th><th>Luaran</th><th style={{ width: 150 }}>Status</th></tr></thead>
                <tbody>
                  {timeline.map((t, i) => (
                    <tr key={t.tahap}>
                      <td className="center">{i + 1}</td>
                      <td className="strong">{t.tahap}</td>
                      <td>{t.periode}</td>
                      <td>{t.hasil}</td>
                      <td><StatusBadge status={t.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 9. HASIL AKHIR ------------------------ */}
        <div className="paper">
          <Section id="hasil" no="9" title="Hasil Akhir">
            <p>{hasilAkhir.ringkasan}</p>
            <h3>9.1 Luaran Project</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th>Luaran</th><th style={{ width: 150 }}>Status</th></tr></thead>
                <tbody>
                  {hasilAkhir.luaran.map((l, i) => (
                    <tr key={l.item}><td className="center">{i + 1}</td><td className="strong">{l.item}</td><td><StatusBadge status={l.status} /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>9.2 Tampilan Aplikasi</h3>
            <div className="shots">
              {hasilAkhir.screenshots.map((s) => (
                <figure key={s.judul} className="shot">
                  <a href={`${import.meta.env.BASE_URL}${s.gambar}`} target="_blank" rel="noreferrer">
                    <img src={`${import.meta.env.BASE_URL}${s.gambar}`} alt={s.judul} loading="lazy" />
                  </a>
                  <figcaption>{s.judul}</figcaption>
                </figure>
              ))}
            </div>
            <h3>9.3 Akun Demo</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th>Peran</th><th>Nama Akun</th><th>Kegunaan</th></tr></thead>
                <tbody>
                  {akunDemo.map((a) => (
                    <tr key={a.role}><td className="strong">{a.role}</td><td>{a.nama}</td><td>{a.tujuan}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {/* ------------------------ 11. CATATAN ------------------------ */}
        <div className="paper">
          <Section id="catatan" no="10" title="Catatan & Rencana Pengembangan">
            <div className="table-wrap">
              <table className="doc-table">
                <thead><tr><th style={{ width: 44 }}>No</th><th style={{ width: 170 }}>Kategori</th><th>Catatan</th></tr></thead>
                <tbody>
                  {catatan.map((c, i) => (
                    <tr key={c.teks}>
                      <td className="center">{i + 1}</td>
                      <td className="strong">{c.tipe}</td>
                      <td>{c.teks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        <footer className="foot">
          {meta.judul} · Dokumentasi Project
        </footer>
      </main>
    </div>
  );
}
