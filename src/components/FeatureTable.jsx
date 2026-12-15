import React, { useMemo, useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { modulFitur } from '../data/content.js';
import { StatusBadge, Bar, persenOf, STATUS } from './Status.jsx';
import { Tutorial, Docs } from './Tutorial.jsx';
import { modulShot, featureHash, APP_URL, hiddenModul, hiddenFitur } from '../data/links.js';
import { tutorials } from '../data/panduan.js';

const FILTERS = [['semua', 'Semua'], ['selesai', 'Selesai'], ['progress', 'Sedang Dikerjakan'], ['rencana', 'Direncanakan']];

export function FeatureTable() {
  const [filter, setFilter] = useState('semua');

  const rows = useMemo(
    () =>
      modulFitur
        .filter((m) => !hiddenModul.includes(m.kode))
        .map((m) => ({
          ...m,
          fitur: m.fitur.filter((f) => !hiddenFitur.includes(f.nama) && (filter === 'semua' || f.status === filter)),
        }))
        .filter((m) => m.fitur.length > 0),
    [filter]
  );

  let counter = 0;

  return (
    <>
      <div className="chips no-print" role="tablist" aria-label="Filter status fitur">
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            className={`chip ${filter === key ? 'chip-on' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="table-wrap">
        <table className="doc-table feat">
          <thead>
            <tr>
              <th style={{ width: 44 }}>No</th>
              <th>Fitur</th>
              <th>Deskripsi</th>
              <th style={{ width: 150 }}>Status</th>
              <th style={{ width: 130 }}>Progres</th>
              <th style={{ width: 190 }}>Berkas Terkait</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => {
              const done = m.fitur.filter((f) => f.status === 'selesai').length;
              return (
                <React.Fragment key={m.kode}>
                  <tr className="group-row" id={`modul-${m.kode}`}>
                    <td colSpan={6}>
                      <strong>Modul {m.kode}.</strong> {m.nama}
                      <span className="group-count">
                        {done}/{m.fitur.length} selesai
                      </span>
                    </td>
                  </tr>
                  {m.fitur.map((f) => {
                    counter += 1;
                    const p = persenOf(f);
                    const shot = featureHash[f.nama] ? { href: `${APP_URL}#${featureHash[f.nama]}`, title: 'Buka fitur di aplikasi' } : modulShot[m.kode];
                    const tut = tutorials[f.nama];
                    return (
                      <tr key={f.nama}>
                        <td className="center">{counter}</td>
                        <td className="strong">
                          {f.status === 'selesai' && (
                            <BadgeCheck size={16} className="verified" aria-label="Terverifikasi selesai" />
                          )}{' '}
                          {shot ? <Docs href={shot.href} title={shot.title}>{f.nama}</Docs> : f.nama}
                          {tut && <Tutorial guide={tut} title={tut.judul} />}
                        </td>
                        <td>{f.deskripsi}</td>
                        <td><StatusBadge status={f.status} /></td>
                        <td>
                          <div className="pct">
                            <Bar value={p} status={f.status} />
                            <span>{p}%</span>
                          </div>
                        </td>
                        <td className="mono">{f.berkas}</td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="note">
        Keterangan:{' '}
        {Object.entries(STATUS).map(([k, v]) => (
          <span key={k} className="legend"><StatusBadge status={k} /></span>
        ))}
      </p>
    </>
  );
}
