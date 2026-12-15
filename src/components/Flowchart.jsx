import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';

const W = 132, H = 58, GX = 82, GY = 50, PAD = 18;

const COLORS = {
  start: { fill: '#4f46e5', stroke: '#4338ca', text: '#fff' },
  proses: { fill: '#ffffff', stroke: '#94a3b8', text: '#0f172a' },
  keputusan: { fill: '#fffbeb', stroke: '#d97706', text: '#0f172a' },
  selesai: { fill: '#ecfdf5', stroke: '#059669', text: '#065f46' },
  gagal: { fill: '#fff1f2', stroke: '#e11d48', text: '#9f1239' },
};

function layout(nodes) {
  const map = {};
  let cols = 0, rows = 0;
  nodes.forEach((n) => {
    map[n.id] = { ...n, x: PAD + n.col * (W + GX), y: PAD + n.row * (H + GY) };
    cols = Math.max(cols, n.col + 1);
    rows = Math.max(rows, n.row + 1);
  });
  return { map, width: PAD * 2 + cols * W + (cols - 1) * GX, height: PAD * 2 + rows * H + (rows - 1) * GY };
}

function route(a, b) {
  const ax = a.x + W / 2, ay = a.y + H / 2, bx = b.x + W / 2, by = b.y + H / 2;
  if (a.row === b.row) {
    const right = b.col > a.col;
    const x1 = right ? a.x + W : a.x, x2 = right ? b.x : b.x + W;
    return { d: `M${x1},${ay} L${x2},${by}`, lx: (x1 + x2) / 2, ly: ay - 8 };
  }
  if (a.col === b.col) {
    const down = b.row > a.row;
    const y1 = down ? a.y + H : a.y, y2 = down ? b.y : b.y + H;
    return { d: `M${ax},${y1} L${bx},${y2}`, lx: ax + 6, ly: (y1 + y2) / 2, anchor: 'start' };
  }
  const right = b.col > a.col, down = b.row > a.row;
  const x1 = right ? a.x + W : a.x;
  const y2 = down ? b.y : b.y + H;
  return { d: `M${x1},${ay} L${bx},${ay} L${bx},${y2}`, lx: (x1 + bx) / 2, ly: ay - 8 };
}

function Chart({ flow }) {
  const { map, width, height } = layout(flow.nodes);
  const mid = `arrow-${flow.id}`;
  return (
    <svg className="flow-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={flow.judul} style={{ minWidth: Math.min(width, 700) }}>
      <defs>
        <marker id={mid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#64748b" />
        </marker>
      </defs>
      {flow.edges.map(([from, to, label], i) => {
        const r = route(map[from], map[to]);
        return (
          <g key={i}>
            <path d={r.d} fill="none" stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${mid})`} />
            {label && <text x={r.lx} y={r.ly} textAnchor={r.anchor || 'middle'} className="flow-edge">{label}</text>}
          </g>
        );
      })}
      {Object.values(map).map((n) => {
        const c = COLORS[n.type];
        const lines = n.label.split('\n');
        const y0 = n.y + H / 2 - ((lines.length - 1) * 8);
        return (
          <g key={n.id}>
            <rect x={n.x} y={n.y} width={W} height={H} rx={n.type === 'keputusan' ? 22 : 12} fill={c.fill} stroke={c.stroke} strokeWidth="1.6" strokeDasharray={n.type === 'keputusan' ? '5 3' : undefined} />
            <text textAnchor="middle" className="flow-node" fill={c.text}>
              {lines.map((l, i) => <tspan key={i} x={n.x + W / 2} y={y0 + i * 16 + 4}>{l}</tspan>)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Flowchart({ flow }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <figure className="flow">
      <div className="flow-bar no-print">
        <strong>{flow.judul}</strong>
        <button type="button" className="tut" onClick={() => setOpen(true)}><Maximize2 size={13} aria-hidden="true" />Perbesar</button>
      </div>
      <div className="flow-wrap"><Chart flow={flow} /></div>
      <div className="flow-legend">
        <span><i style={{ background: '#4f46e5' }} />Mulai</span>
        <span><i style={{ background: '#fff', borderColor: '#94a3b8' }} />Proses</span>
        <span><i style={{ background: '#fffbeb', borderColor: '#d97706' }} />Percabangan</span>
        <span><i style={{ background: '#ecfdf5', borderColor: '#059669' }} />Selesai</span>
        <span><i style={{ background: '#fff1f2', borderColor: '#e11d48' }} />Ditolak</span>
      </div>
      {flow.catatan && <figcaption>{flow.catatan}</figcaption>}
      {open && createPortal(
        <div className="vid-back" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={flow.judul}>
          <div className="vid-box flow-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vid-head">
              <strong>{flow.judul}</strong>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Tutup"><X size={18} /></button>
            </div>
            <div className="vid-scroll flow-wrap" style={{ border: 0, borderRadius: 0 }}><Chart flow={flow} /></div>
          </div>
        </div>,
        document.body
      )}
    </figure>
  );
}
