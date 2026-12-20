import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
  Building2,
  ArrowLeft,
} from 'lucide-react';

export default function SafetyCentrePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
            Safety &amp; Security
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            CampusFind Safety Centre
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Guidelines for verifying ownership, safe collection, and avoiding fraudulent claims.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl campus-gradient px-5 py-2.5 text-sm font-semibold text-white shadow hover:opacity-95"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {/* Column 1: Verifying Ownership */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-4">
              <UserCheck className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">
              Verifying Item Ownership
            </h3>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                <p className="leading-relaxed">
                  Describe specific non-public details (engravings, stickers, contents) that only
                  the true owner would know.
                </p>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                <p className="leading-relaxed">
                  Claims are reviewed by Kaveri University administrators against hidden item
                  verification clues.
                </p>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                <p className="leading-relaxed">
                  Never share your university ID, password, or OTP with anyone claiming to be from
                  CampusFind.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 2: Safe Collection */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mb-4">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">
              Safe Collection at Campus Desk
            </h3>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                <p className="leading-relaxed">
                  Collect items only at the <strong>Office of Student Affairs &amp; Gate 1 Security
                  Desk</strong>, Kaveri University.
                </p>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                <p className="leading-relaxed">
                  Bring your KU ID card and the claim reference number for verification.
                </p>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                <p className="leading-relaxed">
                  Desk hours: Mon – Sat, 8:30 AM to 6:30 PM (24/7 Security Gate drop-off).
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 3: Avoiding Fraud */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-3xl border border-rose-100 bg-rose-50 p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600 mb-4">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">
              Avoiding Fraudulent Claims
            </h3>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-0.5" />
                <p className="leading-relaxed">
                  CampusFind will never ask for your password or payment to release an item.
                </p>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-0.5" />
                <p className="leading-relaxed">
                  Report suspicious messages or fake reports using the Report Abuse option on any
                  item page.
                </p>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-0.5" />
                <p className="leading-relaxed">
                  All claims are logged and reviewed. Fraudulent claims are rejected and accounts
                  may be suspended.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Card */}
      <div className="mt-10 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="campus-gradient p-6 sm:p-8 text-white">
          <h2 className="text-2xl font-extrabold">Need Help?</h2>
          <p className="mt-2 text-sm text-blue-100">
            Contact the Kaveri University Lost &amp; Found Custody Desk for assistance.
          </p>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-blue-200" />
              <span className="text-sm">
                Office of Student Affairs &amp; Gate 1 Security Desk<br />
                <span className="text-xs text-blue-100/80">
                  Ground Floor, Administrative Block, Kaveri University Campus
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-purple-200" />
              <span className="text-sm">
                +91 (080) 2845-9000 (Ext. 214)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-blue-200" />
              <span className="text-sm">
                lostfound@kaveri.edu.in
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-purple-200" />
              <span className="text-sm">
                Mon – Sat, 8:30 AM to 6:30 PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
