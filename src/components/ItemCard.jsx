import React from 'react';
import { Calendar, Eye, HandHeart, Lock, MapPin, Tag } from 'lucide-react';
import { StatusBadge, TypeBadge } from './StatusBadge';
import { CATEGORY_META } from '../lib/constants';

export default function ItemCard({ item, onView, onClaim }) {
  const catStyle = CATEGORY_META[item.category]?.light || 'bg-slate-100 text-slate-700';
  const canClaim =
    item.type === 'found' && !['Returned', 'Closed'].includes(item.status);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
      {/* Image Header */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={item.imageUrl}
          alt={item.itemName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <TypeBadge type={item.type} />
        </div>
        <div className="absolute right-3 top-3">
          <StatusBadge status={item.status} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${catStyle}`}
          >
            <Tag className="h-3 w-3" />
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
            <Lock className="h-3 w-3 text-purple-500" /> Contact Protected
          </span>
        </div>

        <h3 className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-blue-700 transition">
          {item.itemName}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {item.description}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-purple-600" />
            <span>
              {item.type === 'lost' ? 'Lost on' : 'Found on'}:{' '}
              <strong className="font-semibold text-slate-700">{item.date}</strong>
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onView(item)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            <Eye className="h-3.5 w-3.5" /> View Details
          </button>

          {canClaim && onClaim && (
            <button
              type="button"
              onClick={() => onClaim(item)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl campus-gradient px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              <HandHeart className="h-3.5 w-3.5" /> Claim Item
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
