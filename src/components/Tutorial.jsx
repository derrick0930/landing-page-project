import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PlayCircle, ExternalLink, X } from 'lucide-react';

export function Tutorial({ id, q, url, title = 'Tutorial', label = 'Tutorial' }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  if (!id) {
    const href = url || `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
    return (
      <a className="tut no-print" href={href} target="_blank" rel="noreferrer">
        <PlayCircle size={14} aria-hidden="true" />{label}
      </a>
    );
  }

  return (
    <>
      <button type="button" className="tut no-print" onClick={() => setOpen(true)} title={`Tonton tutorial: ${title}`}>
        <PlayCircle size={14} aria-hidden="true" />{label}
      </button>
      {open && createPortal(
        <div className="vid-back" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={`Tutorial ${title}`}>
          <div className="vid-box" onClick={(e) => e.stopPropagation()}>
            <div className="vid-head">
              <strong>Tutorial: {title}</strong>
              <a className="dlink" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Buka di YouTube <ExternalLink size={12} /></a>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Tutup"><X size={18} /></button>
            </div>
            <div className="vid-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={`Tutorial ${title}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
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
