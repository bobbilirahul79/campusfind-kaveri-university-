import React from 'react';

/**
 * Displays a QR code for a campus reference number.
 * Uses the public goqr.me API (no API key required).
 * Only reference numbers (non-PII) are encoded.
 */
export default function QRCodeDisplay({ referenceNumber, size = 160 }) {
  if (!referenceNumber) return null;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(referenceNumber)}&margin=10`;

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Campus Reference QR
      </p>
      <div className="relative inline-block">
        <img
          src={qrUrl}
          alt={`QR code for ${referenceNumber}`}
          className={`rounded-lg border border-slate-200 bg-white p-2 shadow-sm w-${size / 8} h-${size / 8}`}
          loading="lazy"
          decoding="async"
        />
        <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 mask mask-[linear-gradient(black_0%25,black_50%25,transparent_50%25)]" />
      </div>
      <p className="text-xs font-mono font-bold text-slate-700 break-all">
        {referenceNumber}
      </p>
      <p className="text-[10px] text-slate-400">
        Scan to open this report&apos;s reference page
      </p>
    </div>
  );
}
