import React from 'react';
import { BadgeCheck, Clock3, Circle } from 'lucide-react';

export const STATUS = {
  selesai: { label: 'Selesai', cls: 'st-done', Icon: BadgeCheck },
  progress: { label: 'Sedang Dikerjakan', cls: 'st-prog', Icon: Clock3 },
  rencana: { label: 'Direncanakan', cls: 'st-plan', Icon: Circle },
};

export function persenOf(item) {
  if (item.status === 'selesai') return 100;
  if (item.status === 'rencana') return 0;
  return item.persen ?? 50;
}

export function StatusBadge({ status }) {
  const { label, cls, Icon } = STATUS[status];
  return (
    <span className={`badge ${cls}`}>
      <Icon size={14} strokeWidth={2.4} aria-hidden="true" />
      {label}
    </span>
  );
}

export function Bar({ value, status }) {
  return (
    <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`bar-fill ${STATUS[status].cls}`} style={{ width: `${value}%` }} />
    </div>
  );
}
