import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle2, ArrowLeft } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [completed, setCompleted] = false;
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error: updateError } = await supabase.auth.updateUser({
          password,
        });
        if (updateError) {
          setError(updateError.message);
          return;
        }
      } else {
        // Demo mode: simulate reset
        await new Promise((r) => setTimeout(r, 1000));
      }
      setCompleted(true);
    } catch (err) {
      setError(err.message || 'Unable to reset password. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="campus-gradient px-6 py-6 text-white">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            <h1 className="text-xl font-extrabold">Set New Password</h1>
          </div>
          <p className="mt-1 text-xs text-blue-100">
            Create a new password for your CampusFind account.
          </p>
        </div>

        <div className="p-6">
          {!completed ? (
            <>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Type your new password again"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl campus-gradient py-2.5 text-sm font-bold text-white shadow transition ${submitting ? 'opacity-60' : 'hover:opacity-95'}`}
                >
                  {submitting ? 'Resetting...' : 'Reset Password'}
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-slate-500">
                Didn&apos;t receive a link?{' '}
                <Link
                  to="/forgot-password"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Request again
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="text-center py-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                  Password Reset Complete
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Your password has been updated successfully. You can now sign in with your new
                  password.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to="/login"
                  className="inline-flex w-full items-center justify-center rounded-xl campus-gradient py-2.5 text-sm font-bold text-white hover:opacity-95"
                >
                  <ArrowLeft className="h-4 w-4" /> Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
