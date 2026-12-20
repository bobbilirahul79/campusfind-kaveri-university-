import React from 'react';

export function SkeletonItem() {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
      <div className="h-44 w-full bg-slate-200 animate-pulse" />
      <div className="flex-1 flex-col p-4 sm:p-5">
        <div className="h-3 w-12 bg-slate-200 rounded animate-pulse mb-2" />
        <div className="h-3 w-2/3 bg-slate-200 rounded animate-pulse mb-1" />
        <div className="h-2 w-full bg-slate-200 rounded animate-pulse mb-1" />
        <div className="h-2 w-1/2 bg-slate-200 rounded animate-pulse mb-4" />
        <div className="h-3 w-1/3 bg-slate-100 rounded animate-pulse mb-1" />
        <div className="h-3 w-1/4 bg-slate-100 rounded animate-pulse" />
        <div className="mt-4 flex items-center gap-2 pt-1">
          <div className="flex-1 h-9 bg-slate-200 rounded animate-pulse" />
          <div className="h-9 w-1/3 bg-emerald-100 rounded animate-pulse" />
        </div>
      </div>
    </article>
  );
}

export function SkeletonList({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonItem key={i} />
      ))}
    </div>
  );
}
