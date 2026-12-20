import React from 'react';
import { STATUS_META } from '../lib/constants';

export function StatusBadge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.Reported;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}
      title={meta.description}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {status}
    </span>
  );
}

export function TypeBadge({ type }) {
  const isLost = type === 'lost';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${
        isLost
          ? 'bg-rose-600/90 text-white shadow-sm'
          : 'bg-emerald-600/90 text-white shadow-sm'
      }`}
    >
      {isLost ? 'Lost' : 'Found'}
    </span>
  );
}

export function ClaimStatusBadge({ status }) {
  const map = {
    Pending: 'bg-amber-50 text-amber-800 border-amber-200',
    Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        map[status] || map.Pending
      }`}
    >
      {status}
    </span>
  );
}
