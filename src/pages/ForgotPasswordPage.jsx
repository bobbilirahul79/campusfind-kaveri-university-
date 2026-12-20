import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

export default function ForgotPasswordPage() {

  const [email, setEmail] = useState('');
  const [sent, setSent] = false;
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter your Kaveri University email address.');
      return;
    }

    setSubmitting(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (resetError) {
          setError(resetError.message);
          return;
        }
      } else {
        // Demo mode: simulate sending a reset link
        await new Promise((r) => setTimeout(r, 1000));
      }
      setSent(true);
    } catch (err) {
      setError(err.message || 'Unable to send reset link. Please try again.');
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
            <h1 className="text-xl font-extrabold">Reset Password</h1>
          </div>
          <p className="mt-1 text-xs text-blue-100">
            Reset your CampusFind account password securely.
          </p>
        </div>

        <div className="p-6">
          {!sent ? (
            <>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    University Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@kaveri.edu.in"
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
                  <Mail className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-slate-500">
                Remember your password?{' '}
                <Link
                  to="/login"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Sign in instead
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="text-center py-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <Mail className="h-8 w-8" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                  Reset Link Sent
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Check your inbox at <strong>{email}</strong> for a secure password reset link.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  The link will expire shortly for your security. If you don&apos;t see it, check
                  your spam folder.
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <Link
                  to="/login"
                  className="flex-1 inline-flex items-center justify-center rounded-xl campus-gradient py-2.5 text-sm font-bold text-white hover:opacity-95"
                >
                  <ArrowLeft className="h-4 w-4" /> Sign In
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setEmail('');
                  }}
                  className="flex-1 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  Send Another
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
