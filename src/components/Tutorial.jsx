import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PlayCircle, ExternalLink, X, Lightbulb, VideoOff, FileText } from 'lucide-react';

/**
 * Tombol Tutorial.
 * - Mode panduan tertulis: kirim `guide` ({ judul, ringkas, langkah[], tips, videoId? }).
 *   Video hanya ditampilkan bila `guide.videoId` diisi (ID yang sudah diverifikasi).
 * - Mode video lama: kirim `id` (ID YouTube).
 * - Mode tautan: kirim `url` atau `q` (pencarian YouTube).
 */
export function Tutorial({ id, q, url, guide, title = 'Tutorial', label = 'Tutorial' }) {
  const [open, setOpen] = useState(false);
  const videoId = guide?.videoId || id;
  const hasModal = Boolean(guide || id);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  if (!hasModal) {
    const href = url || `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
    return (
      <a className="tut no-print" href={href} target="_blank" rel="noreferrer">
        <PlayCircle size={14} aria-hidden="true" />{label}
      </a>
    );
  }

  return (
    <>
      <button type="button" className="tut no-print" onClick={() => setOpen(true)} title={`Lihat tutorial: ${title}`}>
        <PlayCircle size={14} aria-hidden="true" />{label}
      </button>
      {open && createPortal(
        <div className="vid-back" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={`Tutorial ${title}`}>
          <div className="vid-box" onClick={(e) => e.stopPropagation()}>
            <div className="vid-head">
              <strong>Tutorial: {guide?.judul || title}</strong>
              {videoId && (
                <a className="dlink" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noreferrer">Buka di YouTube <ExternalLink size={12} /></a>
              )}
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Tutup"><X size={18} /></button>
            </div>
            <div className="vid-scroll">
            {videoId ? (
              <div className="vid-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title={`Tutorial ${title}`}
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="vid-frame vid-empty">
                <VideoOff size={34} aria-hidden="true" />
                <strong>Belum memiliki video tutorial</strong>
                <span>Video akan ditambahkan setelah pengujian dan perbaikan bug selesai. Sementara itu, ikuti ringkasan tertulis di bawah.</span>
              </div>
            )}
            {guide && (
              <div className="guide-body">
                <h4 className="guide-h"><FileText size={15} aria-hidden="true" /> Ringkasan Tutorial</h4>
                {guide.ringkas && <p className="guide-sum">{guide.ringkas}</p>}
                <ol className="guide-steps">
                  {guide.langkah.map((l) => <li key={l}>{l}</li>)}
                </ol>
                {guide.tips && (
                  <p className="guide-tip"><Lightbulb size={15} aria-hidden="true" /><span>{guide.tips}</span></p>
                )}
              </div>
            )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

export function Docs({ href, children, title }) {
  const ext = /^https?:/.test(href);
  return (
    <a className="dlink" href={href} title={title} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
      {ext && <ExternalLink size={12} aria-hidden="true" />}
    </a>
  );
}
