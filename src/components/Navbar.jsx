import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Compass,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  UserCircle2,
  X,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function Navbar() {
  const {
    currentUser,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    demoSignIn,
    logout,
  } = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-blue-50 text-blue-700 shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl campus-gradient text-white shadow-md shadow-blue-600/20 transition group-hover:scale-105">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              CampusFind <span className="text-purple-600">– Kaveri University</span>
            </p>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Official Lost &amp; Found Recovery Portal
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/browse" className={navLinkClass}>
            Browse Items
          </NavLink>
          <NavLink to="/report-lost" className={navLinkClass}>
            Report Lost
          </NavLink>
          <NavLink to="/report-found" className={navLinkClass}>
            Report Found
          </NavLink>
          {currentUser && currentUser.role === 'student' && (
            <NavLink to="/student-dashboard" className={navLinkClass}>
              Student Dashboard
            </NavLink>
          )}
          <NavLink to="/admin" className={navLinkClass}>
            Admin Portal
          </NavLink>
          <NavLink to="/safety-centre" className={navLinkClass}>
            Safety Centre
          </NavLink>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          {currentUser && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white shadow">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                  <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-sm font-bold text-slate-900">
                      Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-purple-600"
                    >
                      <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <p className="py-6 text-center text-xs text-slate-500">
                        No notifications yet.
                      </p>
                    ) : (
                      notifications.slice(0, 8).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className={`w-full rounded-xl border p-2.5 text-left transition ${
                            n.isRead
                              ? 'border-slate-100 bg-slate-50/60 text-slate-600'
                              : 'border-blue-100 bg-blue-50/70 text-slate-900'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-bold">{n.title}</p>
                            {!n.isRead && (
                              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-purple-600" />
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">{n.message}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Account Pill */}
          {currentUser ? (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() =>
                  navigate(currentUser.role === 'admin' ? '/admin' : '/student-dashboard')
                }
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition hover:border-purple-300 hover:bg-purple-50"
              >
                {currentUser.role === 'admin' ? (
                  <ShieldCheck className="h-4 w-4 text-purple-600" />
                ) : (
                  <UserCircle2 className="h-4 w-4 text-blue-600" />
                )}
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-800 max-w-[130px] truncate">
                    {currentUser.fullName}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-purple-600">
                    {currentUser.role}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={logout}
                className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl campus-gradient px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              <LogIn className="h-4 w-4" /> Sign In
            </Link>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/browse" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Browse Items
            </NavLink>
            <NavLink
              to="/report-lost"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Report Lost Item
            </NavLink>
            <NavLink
              to="/report-found"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Report Found Item
            </NavLink>
            <NavLink
              to="/student-dashboard"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Student Dashboard
            </NavLink>
            <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Admin Portal
            </NavLink>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">{currentUser.fullName}</p>
                  <p className="text-[11px] text-purple-600 uppercase font-semibold">
                    {currentUser.role} • {currentUser.universityId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg campus-gradient px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <LogIn className="h-3.5 w-3.5" /> Sign In / Register
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    demoSignIn('student');
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" /> Demo Student
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
