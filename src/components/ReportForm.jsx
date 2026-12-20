import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Lock,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CAMPUS_LOCATIONS, ITEM_CATEGORIES } from '../lib/constants';
import { fileToDataUrl, validateImageFile, validateReportForm } from '../lib/validators';
import { usePortal } from '../context/PortalContext';

export default function ReportForm({ mode = 'lost' }) {
  const isLost = mode === 'lost';
  const { currentUser, submitReport } = usePortal();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];

  const [values, setValues] = useState({
    itemName: '',
    category: ITEM_CATEGORIES[0],
    description: '',
    privateDetails: '',
    date: today,
    location: CAMPUS_LOCATIONS[0],
    custodyLocation: 'Campus Security Desk – Gate 1',
    reporterName: currentUser?.fullName || '',
    universityId: currentUser?.universityId || '',
    contactEmail: currentUser?.email || '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [imageError, setImageError] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedItem, setSubmittedItem] = useState(null);

  const updateField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const check = validateImageFile(file);
    if (!check.valid) {
      setImageError(check.error);
      setImageFile(null);
      setImagePreview('');
      return;
    }

    try {
      const dataUrl = await fileToDataUrl(file);
      setImageError('');
      setImageFile(file);
      setImagePreview(dataUrl);
    } catch (err) {
      setImageError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: formErrors } = validateReportForm(values, mode);
    if (!isValid || imageError) {
      setErrors(formErrors);
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitReport(mode, {
        ...values,
        imageFile,
        imageDataUrl: imagePreview,
      });
      setSubmittedItem(created);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedItem) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
          {isLost ? 'Lost Item Report Submitted!' : 'Found Item Report Submitted!'}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          <strong>{submittedItem.itemName}</strong> has been logged with status{' '}
          <span className="font-semibold text-blue-700">{submittedItem.status}</span>. Your personal
          email and university ID are securely hidden from public listings.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/browse"
            className="rounded-xl campus-gradient px-5 py-2.5 text-sm font-semibold text-white shadow"
          >
            Browse Campus Items
          </Link>
          {currentUser?.role === 'student' && (
            <Link
              to="/student-dashboard"
              className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              View in My Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmittedItem(null);
              setValues((prev) => ({ ...prev, itemName: '', description: '', privateDetails: '' }));
              setImageFile(null);
              setImagePreview('');
            }}
            className="rounded-xl border border-blue-200 px-5 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-blue-900/5"
    >
      {/* Top Banner */}
      <div className="campus-gradient px-6 py-6 text-white sm:px-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          Kaveri University CampusFind
        </div>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          {isLost ? 'Report a Lost Belonging' : 'Report a Found Item'}
        </h1>
        <p className="mt-1 text-sm text-blue-100">
          {isLost
            ? 'Provide accurate details so Campus Security and fellow students can help trace your belonging.'
            : 'Help a Kaveri University student recover their item safely. Hidden verification notes protect ownership.'}
        </p>
      </div>

      <div className="space-y-6 p-6 sm:p-8">
        {/* Privacy Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-xs text-blue-900">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <p className="leading-relaxed">
            <strong>Security Guarantee:</strong> Your name, university ID, contact email, and
            private identifying clues are <strong>never shown publicly</strong> on the portal. Only
            authorized CampusFind admins can access them for verification.
          </p>
        </div>

        {/* Item Name & Category */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
              {isLost ? 'Item Name' : 'Found Item Name'} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={values.itemName}
              onChange={(e) => updateField('itemName', e.target.value)}
              placeholder={
                isLost
                  ? 'e.g., Samsung Galaxy S23 Ultra (Black)'
                  : 'e.g., Brown Leather Wallet / AirPods Case'
              }
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.itemName && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.itemName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
              Item Category <span className="text-rose-500">*</span>
            </label>
            <select
              value={values.category}
              onChange={(e) => updateField('category', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            >
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.category}</p>
            )}
          </div>
        </div>

        {/* Public Description */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            Item Description (Visible Publicly) <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            value={values.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe colour, brand, model, or general visible condition. Do NOT include sensitive ID numbers or secret marks here."
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          {errors.description && (
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.description}
            </p>
          )}
        </div>

        {/* Private Verification Detail */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-purple-800">
            {isLost
              ? 'Hidden Identifying Marks (Private — For Ownership Proof)'
              : 'Private Verification Clue (Hidden from Public — Used by Admin)'}
          </label>
          <textarea
            rows={2}
            value={values.privateDetails}
            onChange={(e) => updateField('privateDetails', e.target.value)}
            placeholder={
              isLost
                ? 'e.g., Lockscreen image, sticker inside cover, initials, unique scratch...'
                : 'e.g., Specific engraving, cash amount, or contents inside so only true owner can describe it'
            }
            className="mt-1.5 w-full rounded-xl border border-purple-200 bg-purple-50/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* Date & Campus Location */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
              {isLost ? 'Lost Date' : 'Found Date'} <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              max={today}
              value={values.date}
              onChange={(e) => updateField('date', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.date && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.date}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
              {isLost ? 'Lost Location Inside University' : 'Found Location'}{' '}
              <span className="text-rose-500">*</span>
            </label>
            <select
              value={values.location}
              onChange={(e) => updateField('location', e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            >
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            {errors.location && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.location}</p>
            )}
          </div>
        </div>

        {!isLost && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
              Safe Custody / Drop-Off Desk
            </label>
            <input
              type="text"
              value={values.custodyLocation}
              onChange={(e) => updateField('custodyLocation', e.target.value)}
              placeholder="e.g., Campus Security Desk – Gate 1 or Block A Reception"
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500"
            />
          </div>
        )}

        {/* Photo Upload with Validation */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
            Upload Item Photograph (JPG, PNG, WEBP • Max 5 MB)
          </label>
          <div className="mt-2 flex flex-col gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center">
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold text-blue-700 shadow-sm transition hover:bg-blue-50">
              <ImagePlus className="h-4 w-4" />
              {imagePreview ? 'Change Photograph' : 'Choose Photograph'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {imagePreview ? (
              <div className="flex items-center gap-3">
                <img
                  src={imagePreview}
                  alt="Uploaded preview"
                  className="h-16 w-24 rounded-xl border border-slate-200 object-cover"
                />
                <div className="text-xs">
                  <p className="font-semibold text-slate-800">{imageFile?.name}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview('');
                      setImageError('');
                    }}
                    className="mt-1 inline-flex items-center gap-1 font-semibold text-rose-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Optional: If no photo is uploaded, CampusFind attaches a clean category badge.
              </p>
            )}
          </div>
          {imageError && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" /> {imageError}
            </p>
          )}
        </div>

        {/* Reporter Identity (Protected) */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="text-sm font-extrabold text-slate-900">
            {isLost ? 'Student Details (Private)' : 'Person Reporting the Item (Private)'}
          </h3>
          <div className="mt-3 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {isLost ? 'Student Name' : 'Person Reporting Name'}{' '}
                <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={values.reporterName}
                onChange={(e) => updateField('reporterName', e.target.value)}
                placeholder="Full Name"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500"
              />
              {errors.reporterName && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.reporterName}</p>
              )}
            </div>

            {isLost && (
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  University ID <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={values.universityId}
                  onChange={(e) => updateField('universityId', e.target.value)}
                  placeholder="e.g., KU2024CSE042"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm uppercase outline-none transition focus:border-blue-500"
                />
                {errors.universityId && (
                  <p className="mt-1 text-xs font-medium text-rose-600">{errors.universityId}</p>
                )}
              </div>
            )}

            <div className={isLost ? 'sm:col-span-2' : ''}>
              <label className="block text-xs font-bold text-slate-700">
                Contact Email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                value={values.contactEmail}
                onChange={(e) => updateField('contactEmail', e.target.value)}
                placeholder="name@kaveri.edu.in"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500"
              />
              {errors.contactEmail && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.contactEmail}</p>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl campus-gradient px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:opacity-95 disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" />
            {submitting
              ? 'Submitting...'
              : isLost
              ? 'Submit Lost Item Report'
              : 'Submit Found Item Report'}
          </button>
        </div>
      </div>
    </form>
  );
}
