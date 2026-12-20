import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Database, Mail, MapPin, Phone, RotateCcw, ShieldCheck } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function Footer() {
  const { supabaseReady, isSupabaseConfigured, resetDemoData } = usePortal();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* University Branding */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl campus-gradient text-white">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">CampusFind – Kaveri University</p>
                <p className="text-xs text-slate-400">Centralized Lost &amp; Found Portal</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Helping students, faculty, and staff of Kaveri University safely report, track,
              verify, and recover misplaced campus belongings with privacy-first security.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-[11px] font-medium">
              <Database className="h-3.5 w-3.5 text-purple-400" />
              {isSupabaseConfigured && supabaseReady
                ? 'Supabase Live Backend Connected'
                : 'Interactive Demo Mode (Local Storage + Supabase Ready)'}
            </div>
          </div>

          {/* Quick Portal Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Portal Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/browse" className="hover:text-blue-400 transition">
                  Search &amp; Browse Items
                </Link>
              </li>
              <li>
                <Link to="/report-lost" className="hover:text-blue-400 transition">
                  Report a Lost Item
                </Link>
              </li>
              <li>
                <Link to="/report-found" className="hover:text-blue-400 transition">
                  Report a Found Item
                </Link>
              </li>
              <li>
                <Link to="/student-dashboard" className="hover:text-blue-400 transition">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-purple-400 transition">
                  Admin Verification Portal
                </Link>
              </li>
              <li>
                <Link to="/safety-centre" className="hover:text-blue-400 transition">
                  Safety Centre
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Help Desk */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Campus Help &amp; Custody Desk
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>Office of Student Affairs &amp; Gate 1 Security Desk, Kaveri University</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-purple-400" />
                <span>+91 (080) 2845-9000 (Ext. 214)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <span>lostfound@kaveri.edu.in</span>
              </li>
            </ul>
          </div>

          {/* Security & Demo Controls */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Privacy &amp; Demo Controls
            </h3>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Student emails, university IDs, phone numbers, and hidden item verification clues
                are never exposed publicly.
              </span>
            </p>
            <button
              type="button"
              onClick={resetDemoData}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-purple-500 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Sample Demo Data
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} CampusFind – Kaveri University. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Supabase</p>
        </div>
      </div>
    </footer>
  );
}
