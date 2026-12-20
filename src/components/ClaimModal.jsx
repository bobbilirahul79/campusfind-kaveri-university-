import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HandHeart, Lock, ShieldCheck, X } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { validateClaimForm } from '../lib/validators';

export default function ClaimModal({ item, onClose }) {
  const { currentUser, submitClaimRequest } = usePortal();
  const [identifyingDetails, setIdentifyingDetails] = useState('');
  const [proofNote, setProofNote] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  if (!item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    const { isValid, errors: valErrors } = validateClaimForm({ identifyingDetails });
    if (!isValid) {
      setErrors(valErrors);
      return;
    }

    const res = submitClaimRequest({
      foundItemId: item.id,
      identifyingDetails,
      proofNote,
    });

    if (!res.ok) {
      setServerError(res.error);
      return;
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
          aria-label="Close claim dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5 text-purple-700">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
            <HandHeart className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">Request Item Ownership Claim</h3>
            <p className="text-xs text-slate-500">Item: {item.itemName}</p>
          </div>
        </div>

        {!currentUser ? (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-bold">Student Authentication Required</p>
            <p className="mt-1 text-xs leading-relaxed">
              Please sign in with your Kaveri University account to submit a verified claim request.
            </p>
            <Link
              to="/login"
              onClick={onClose}
              className="mt-3 inline-flex items-center rounded-lg campus-gradient px-4 py-2 text-xs font-semibold text-white"
            >
              Go to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-xs text-blue-900">
              <div className="flex items-center gap-1.5 font-bold">
                <Lock className="h-3.5 w-3.5 text-blue-600" /> Non-Public Verification Step
              </div>
              <p className="mt-1 leading-relaxed text-blue-800/90">
                Describe details that are <strong>not publicly shown</strong> (such as lockscreen
                wallpaper, inner engravings, stickers, serial digits, or contents inside). Only
                Kaveri University Admins review this proof.
              </p>
            </div>

            {serverError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                {serverError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs">
              <div>
                <p className="text-slate-500">Claimant</p>
                <p className="font-bold text-slate-800">{currentUser.fullName}</p>
              </div>
              <div>
                <p className="text-slate-500">University ID</p>
                <p className="font-bold text-slate-800">{currentUser.universityId}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Hidden Identifying Characteristics <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={4}
                value={identifyingDetails}
                onChange={(e) => {
                  setIdentifyingDetails(e.target.value);
                  setErrors((prev) => ({ ...prev, identifyingDetails: '' }));
                }}
                placeholder="e.g., Engraved initials 'S.M. 2025' inside the lid, specific wallpaper, contents inside pocket..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              {errors.identifyingDetails && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.identifyingDetails}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Additional Proof / Pickup Availability (Optional)
              </label>
              <input
                type="text"
                value={proofNote}
                onChange={(e) => setProofNote(e.target.value)}
                placeholder="e.g., Can show purchase invoice or device Bluetooth pairing at Gate 1 desk"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl campus-gradient px-5 py-2 text-sm font-semibold text-white shadow-md hover:opacity-95"
              >
                <ShieldCheck className="h-4 w-4" /> Submit Claim for Verification
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
