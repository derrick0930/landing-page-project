import React from 'react';

export function Section({ id, no, title, children }) {
  return (
    <section id={id} className="sec">
      <h2 className="sec-title">
        <span className="sec-no">{no}.</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
