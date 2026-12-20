import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Building2,
  Calendar,
  HandHeart,
  Lock,
  MapPin,
  ShieldAlert,
  Tag,
  UserCheck,
  X,
} from 'lucide-react';
import { StatusBadge, TypeBadge } from './StatusBadge';
import QRCodeDisplay from './QRCodeDisplay';
import { ITEM_STATUSES } from '../lib/constants';
import { usePortal } from '../context/PortalContext';

export default function ItemDetailModal({ item, onClose, onRequestClaim }) {
  const { lostItems, foundItems, currentUser } = usePortal();

  // Smart matching: find items of the opposite type with same category
  // Always called (not conditional) to satisfy React Hook rules
  const potentialMatches = useMemo(() => {
    if (!item) return [];
    const opposite = item.type === 'lost' ? foundItems : lostItems;
    const safeOpposite = opposite.map((i) => {
      const isOwner = Boolean(currentUser && i.userId && currentUser.id === i.userId);
      const isAdmin = Boolean(currentUser && currentUser.role === 'admin');
      return {
        ...i,
        reporterName: (isOwner || isAdmin) ? i.reporterName : 'Verified Campus Member',
        contactEmail: (isOwner || isAdmin) ? i.contactEmail : 'Protected via CampusFind Desk',
        reporterUniversityId: (isOwner || isAdmin) ? i.reporterUniversityId : 'Hidden for Privacy',
      };
    });

    return safeOpposite
      .filter((i) => i.category === item.category)
      .filter((i) => i.id !== item.id)
      .filter((i) => i.status !== 'Closed' && i.status !== 'Returned')
      .slice(0, 3);
  }, [item, lostItems, foundItems, currentUser]);

  if (!item) return null;

  const canClaim =
    item.type === 'found' && !['Returned', 'Closed'].includes(item.status);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-slate-100"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="relative h-60 w-full bg-slate-100 sm:h-72">
          <img src={item.imageUrl} alt={item.itemName} className="h-full w-full object-cover" />
          <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
            <TypeBadge type={item.type} />
            <StatusBadge status={item.status} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-purple-700">
            <Tag className="h-3.5 w-3.5" />
            <span>{item.category}</span>
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
            {item.itemName}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>

          {item.referenceNumber && (
            <div className="mt-5 rounded-xl border border-purple-100 bg-purple-50 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-bold text-purple-900">
                  Campus Reference Number
                </span>
              </div>
              <div className="flex items-center gap-4 mb-2">
                <span className="text-xs font-mono font-bold text-slate-700 bg-white px-2.5 py-1.5 rounded border border-slate-200">
                  {item.referenceNumber}
                </span>
                <QRCodeDisplay referenceNumber={item.referenceNumber} size={120} />
              </div>
              <p className="text-[10px] text-slate-400">
                Share this reference number with the Campus Help Desk to speed up recovery.
              </p>
            </div>
          )}

          <div className="mt-5 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 text-xs">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <div>
                <p className="font-semibold text-slate-500">
                  {item.type === 'lost' ? 'Last Seen Location' : 'Found Location'}
                </p>
                <p className="font-bold text-slate-800">{item.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
              <div>
                <p className="font-semibold text-slate-500">
                  {item.type === 'lost' ? 'Lost Date' : 'Found Date'}
                </p>
                <p className="font-bold text-slate-800">{item.date}</p>
              </div>
            </div>

            {item.type === 'found' && item.custodyLocation && (
              <div className="flex items-start gap-2.5 text-xs sm:col-span-2">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                <div>
                  <p className="font-semibold text-slate-500">Current Safe Custody Desk</p>
                  <p className="font-bold text-slate-800">{item.custodyLocation}</p>
                </div>
              </div>
            )}
          </div>

          {/* Privacy Guard Box */}
          {item.canViewSensitive ? (
            <div className="mt-4 rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-xs">
              <div className="flex items-center gap-2 font-bold text-purple-900">
                <UserCheck className="h-4 w-4 text-purple-600" />
                Protected Owner / Admin Verification Record
              </div>
              <div className="mt-2 space-y-1.5 text-slate-700">
                <p>
                  <strong>Reporter:</strong> {item.reporterName} ({item.reporterUniversityId})
                </p>
                <p>
                  <strong>Contact Email:</strong> {item.contactEmail}
                </p>
                {item.privateDetails && (
                  <p>
                    <strong>Hidden Verification Details:</strong> {item.privateDetails}
                  </p>
                )}
                {item.adminNotes && (
                  <p>
                    <strong>Admin Notes:</strong> {item.adminNotes}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs text-blue-900">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <div>
                <p className="font-bold">Privacy &amp; Ownership Security Enabled</p>
                <p className="mt-0.5 leading-relaxed text-blue-800/90">
                  Reporter contact details, university IDs, and hidden item characteristics are
                  masked publicly. Submit an ownership claim so CampusFind Admin can verify your
                  identity.
                </p>
              </div>
            </div>
          )}

          {/* Recovery Tracking */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="h-4 w-4 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900">Recovery Tracking</h4>
            </div>
            <div className="relative">
              <div className="absolute left-2.5 top-4 bottom-4 w-0.5 bg-slate-200" />
              {[
                { status: 'Reported', label: 'Report Submitted', icon: '📝' },
                { status: 'Under Review', label: 'Under Review', icon: '🔍' },
                { status: 'Matched', label: 'Possible Match Found', icon: '🔗' },
                { status: 'Claim Pending', label: 'Ownership Claim Submitted', icon: '📋' },
                { status: 'Approved', label: 'Ownership Verified', icon: '✅' },
                { status: 'Returned', label: 'Item Returned', icon: '🎒' },
              ].map((step) => {
                const isActive = ITEM_STATUSES.indexOf(item.status) >= ITEM_STATUSES.indexOf(step.status);
                const isCurrent = item.status === step.status;
                return (
                  <div key={step.status} className="relative flex items-center gap-3 mb-4 last:mb-0">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border z-10 ${
                      isCurrent
                        ? 'bg-blue-600 text-white border-blue-600'
                        : isActive
                          ? 'bg-emerald-100 text-emerald-600 border-emerald-300'
                          : 'bg-slate-100 text-slate-400 border-slate-300'
                    }`}>
                      {isCurrent ? (
                        <span className="text-xs">{step.icon}</span>
                      ) : (
                        <span className={`text-xs ${
                          isActive ? 'text-emerald-600 font-bold' : 'text-slate-400'
                        }`}>{isActive ? '✓' : step.icon}</span>
                      )}
                    </div>
                    <div>
                      <p className={`text-xs font-bold ${
                        isCurrent ? 'text-blue-700' : 'text-slate-600'
                      }`}>{step.label}</p>
                      <p className="text-[10px] text-slate-400">
                        {isCurrent ? 'Current status' : isActive ? 'Completed' : 'Pending'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Smart Item Matching */}
          {potentialMatches.length > 0 && (
            <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="h-4 w-4 text-amber-600" />
                <h4 className="text-sm font-bold text-amber-900">
                  Possible Matches Found
                </h4>
              </div>
              <p className="text-xs text-amber-700 mb-3">
                The following {item.type === 'lost' ? 'found' : 'lost'} items share the same
                category and may belong to you. Review and submit a claim if one matches.
              </p>
              <div className="grid gap-3">
                {potentialMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex items-center gap-3 rounded-lg border border-amber-200 bg-white p-3"
                  >
                    <div className="flex-shrink-0">
                      <img
                        src={match.imageUrl}
                        alt={match.itemName}
                        className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {match.itemName}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {match.location} • {match.date}
                      </p>
                      <p className="text-[10px] text-amber-600 font-semibold mt-0.5">
                        Ref: {match.referenceNumber || match.id}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRequestClaim(match)}
                      className="shrink-0 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-700 hover:bg-amber-100 transition"
                    >
                      Claim
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer CTA */}
          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Close
            </button>

            {canClaim && onRequestClaim && (
              <button
                type="button"
                onClick={() => onRequestClaim(item)}
                className="inline-flex items-center gap-2 rounded-xl campus-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
              >
                <HandHeart className="h-4 w-4" /> Submit Claim Request
              </button>
            )}

            {item.type === 'found' && item.status === 'Returned' && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700">
                <ShieldAlert className="h-4 w-4" /> Item Already Returned to Owner
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                window.alert(
                  'Report Abuse: Your report has been submitted to Kaveri University administrators for review.'
                );
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition"
            >
              <AlertTriangle className="h-3.5 w-3.5" /> Report Abuse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
