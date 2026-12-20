import React, { useState } from 'react';
import { Save, User, Mail, Building2, X } from 'lucide-react';

export default function EditProfileModal({ user, onClose }) {
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!user) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter a valid full name.');
      return;
    }
    if (!department.trim()) {
      setError('Please enter your department.');
      return;
    }

    setSuccess('Profile updated successfully.');
    setTimeout(() => {
      setSuccess('');
      onClose();
    }, 1200);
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
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <User className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-extrabold text-slate-900">Edit Profile</h3>
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Update your display name and department. Your email and university ID cannot be changed
          here.
        </p>

        {error && (
          <p className="mb-4 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
            {error}
          </p>
        )}
        {success && (
          <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
            {success}
          </p>
        )}

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Department <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 space-y-1">
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 shrink-0 text-slate-400" />
              <span>
                <strong>Email:</strong> {user.email}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-3 w-3 shrink-0 text-slate-400" />
              <span>
                <strong>University ID:</strong> {user.universityId}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">
              Email and University ID are identity fields and cannot be modified from this page.
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl campus-gradient px-5 py-2 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
            >
              <Save className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
