import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Lock,
  Logs,
  Package,
  Search,
  ShieldCheck,
  UserCircle2,
  XCircle,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { ITEM_CATEGORIES, ITEM_STATUSES } from '../lib/constants';
import { ClaimStatusBadge, StatusBadge, TypeBadge } from '../components/StatusBadge';

export default function AdminDashboardPage() {
  const {
    currentUser,
    lostItems,
    foundItems,
    claims,
    login,
    demoSignIn,
    adminUpdateItemStatus,
    adminModerateReport,
    adminReviewClaim,
    activityLogs,
  } = usePortal();

  const [adminEmail, setAdminEmail] = useState('admin.lostfound@kaveri.edu.in');
  const [adminPass, setAdminPass] = useState('KaveriAdmin2026');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('claims');
  const [reportSearch, setReportSearch] = useState('');
  const [reportTypeFilter, setReportTypeFilter] = useState('all');
  const [reportStatusFilter, setReportStatusFilter] = useState('all');
  const [reviewNotesMap, setReviewNotesMap] = useState({});

  const isAdmin = currentUser?.role === 'admin';

  // KPIs
  const pendingClaims = useMemo(
    () => claims.filter((c) => c.status === 'Pending'),
    [claims]
  );

  const returnedCount = useMemo(
    () => [...lostItems, ...foundItems].filter((i) => i.status === 'Returned').length,
    [lostItems, foundItems]
  );

  const allReports = useMemo(() => {
    const combined = [...lostItems, ...foundItems].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    const q = reportSearch.trim().toLowerCase();
    return combined.filter((item) => {
      if (reportTypeFilter !== 'all' && item.type !== reportTypeFilter) return false;
      if (reportStatusFilter !== 'all' && item.status !== reportStatusFilter) return false;
      if (q) {
        const hay = `${item.itemName} ${item.reporterName} ${item.reporterUniversityId} ${item.location} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [lostItems, foundItems, reportSearch, reportTypeFilter, reportStatusFilter]);

  const categoryStats = useMemo(() => {
    const all = [...lostItems, ...foundItems];
    return ITEM_CATEGORIES.map((cat) => ({
      category: cat,
      count: all.filter((i) => i.category === cat).length,
    })).sort((a, b) => b.count - a.count);
  }, [lostItems, foundItems]);

  const statusStats = useMemo(() => {
    const all = [...lostItems, ...foundItems];
    return ITEM_STATUSES.map((st) => ({
      status: st,
      count: all.filter((i) => i.status === st).length,
    }));
  }, [lostItems, foundItems]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await login({
      email: adminEmail,
      password: adminPass,
      expectedRole: 'admin',
    });
    if (!res.ok) setLoginError(res.error);
  };

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="campus-gradient px-6 py-6 text-white">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6" />
              <h1 className="text-xl font-extrabold">Admin Portal Login</h1>
            </div>
            <p className="mt-1 text-xs text-blue-100">
              Restricted to authorized Kaveri University Lost &amp; Found administrators.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4 p-6">
            {currentUser && currentUser.role !== 'admin' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                Currently signed in as Student (<strong>{currentUser.fullName}</strong>). Admin
                privileges are required to approve claims or modify item statuses.
              </div>
            )}

            {loginError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700">Admin Email</label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">Password</label>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl campus-gradient py-2.5 text-sm font-bold text-white shadow hover:opacity-95"
            >
              Sign In to Admin Dashboard
            </button>

            <div className="border-t border-slate-100 pt-4 text-center">
              <p className="text-[11px] text-slate-500">For college project demo preview:</p>
              <button
                type="button"
                onClick={() => demoSignIn('admin')}
                className="mt-2 w-full rounded-xl border border-purple-200 bg-purple-50 py-2 text-xs font-bold text-purple-700 transition hover:bg-purple-100"
              >
                One-Click Demo Admin Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Authorized Admin Access
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            CampusFind Admin Dashboard
          </h1>
          <p className="text-sm text-slate-600">
            Verify ownership claims, moderate reports, update item statuses, and monitor campus
            recovery analytics.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Lost Reports
            </span>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Package className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{lostItems.length}</p>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Found Reports
            </span>
            <div className="rounded-xl bg-purple-50 p-2 text-purple-600">
              <FileCheck2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">{foundItems.length}</p>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Pending Claims
            </span>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-amber-700">{pendingClaims.length}</p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Successfully Returned
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-emerald-700">{returnedCount}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          {
            id: 'claims',
            label: `Manage Claim Requests (${pendingClaims.length} pending)`,
            icon: ClipboardCheck,
          },
          {
            id: 'reports',
            label: `Manage All Reports (${lostItems.length + foundItems.length})`,
            icon: Package,
          },
          { id: 'stats', label: 'Activity Statistics', icon: BarChart3 },
          { id: 'activity-logs', label: 'Activity Logs', icon: Logs },
          { id: 'manage-users', label: 'Manage Users', icon: UserCircle2 },
          { id: 'announcements', label: 'Announcements', icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                active
                  ? 'campus-gradient text-white shadow'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CLAIM VERIFICATION */}
      {activeTab === 'claims' && (
        <div className="mt-6 space-y-4">
          {claims.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No claim requests recorded yet.
            </div>
          ) : (
            claims.map((claim) => {
              const linkedItem = foundItems.find((f) => f.id === claim.foundItemId);
              return (
                <div
                  key={claim.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900">
                          {claim.foundItemName}
                        </h3>
                        <ClaimStatusBadge status={claim.status} />
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        Claimant: <strong>{claim.claimantName}</strong> (
                        {claim.claimantUniversityId}) • {claim.claimantEmail}
                      </p>
                    </div>
                    <span className="text-xs text-slate-400">
                      Submitted {new Date(claim.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Side-by-side Ownership Comparison */}
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs">
                      <p className="font-bold text-blue-900">
                        Claimant’s Submitted Non-Public Proof
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-700">
                        {claim.identifyingDetails}
                      </p>
                      {claim.proofNote && (
                        <p className="mt-1.5 text-slate-600">
                          <strong>Additional Note:</strong> {claim.proofNote}
                        </p>
                      )}
                    </div>

                    <div className="rounded-xl border border-purple-100 bg-purple-50/70 p-3.5 text-xs">
                      <p className="flex items-center gap-1.5 font-bold text-purple-900">
                        <Lock className="h-3.5 w-3.5" /> Hidden Item Verification Clue
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-700">
                        {linkedItem?.privateDetails || 'No hidden note recorded on found item.'}
                      </p>
                      {linkedItem?.custodyLocation && (
                        <p className="mt-1.5 text-slate-600">
                          <strong>Custody Desk:</strong> {linkedItem.custodyLocation}
                        </p>
                      )}
                    </div>
                  </div>

                  {claim.status === 'Pending' ? (
                    <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        value={reviewNotesMap[claim.id] || ''}
                        onChange={(e) =>
                          setReviewNotesMap((prev) => ({
                            ...prev,
                            [claim.id]: e.target.value,
                          }))
                        }
                        placeholder="Optional admin verification notes..."
                        className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-blue-500"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            adminReviewClaim(claim.id, 'Approved', reviewNotesMap[claim.id])
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-4 w-4" /> Approve &amp; Mark Returned
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            adminReviewClaim(claim.id, 'Rejected', reviewNotesMap[claim.id])
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-rose-700"
                        >
                          <XCircle className="h-4 w-4" /> Reject Claim
                        </button>
                      </div>
                    </div>
                  ) : (
                    claim.adminReviewNotes && (
                      <p className="mt-3 text-xs text-slate-500">
                        <strong>Admin Decision Note:</strong> {claim.adminReviewNotes}
                      </p>
                    )
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: MANAGE ALL REPORTS */}
      {activeTab === 'reports' && (
        <div className="mt-6">
          {/* Search & Filters */}
          <div className="mb-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
            <div className="relative sm:col-span-2">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={reportSearch}
                onChange={(e) => setReportSearch(e.target.value)}
                placeholder="Search by item, reporter name, university ID, or location..."
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={reportTypeFilter}
              onChange={(e) => setReportTypeFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
            >
              <option value="all">All Types (Lost &amp; Found)</option>
              <option value="lost">Lost Only</option>
              <option value="found">Found Only</option>
            </select>

            <select
              value={reportStatusFilter}
              onChange={(e) => setReportStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
            >
              <option value="all">All Statuses</option>
              {ITEM_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Reports List */}
          <div className="space-y-3">
            {allReports.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={item.imageUrl}
                    alt={item.itemName}
                    className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <TypeBadge type={item.type} />
                      <StatusBadge status={item.status} />
                      <span className="text-[11px] font-semibold text-slate-400">
                        {item.isApproved ? 'Approved Publicly' : 'Hidden / Rejected'}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-extrabold text-slate-900">
                      {item.itemName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {item.category} • {item.location} • {item.date}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      <strong>Private Reporter:</strong> {item.reporterName} (
                      {item.reporterUniversityId}) • {item.contactEmail}
                    </p>
                    {item.privateDetails && (
                      <p className="mt-1 text-xs text-purple-800">
                        <strong>Private Clue:</strong> {item.privateDetails}
                      </p>
                    )}
                  </div>
                </div>

                {/* Admin Status & Approval Controls */}
                <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
                  <select
                    value={item.status}
                    onChange={(e) => adminUpdateItemStatus(item.type, item.id, e.target.value)}
                    aria-label={`Update status for ${item.itemName}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500"
                  >
                    {ITEM_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        Status: {st}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => adminModerateReport(item.type, item.id, true)}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => adminModerateReport(item.type, item.id, false)}
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ACTIVITY STATISTICS */}
      {activeTab === 'stats' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900">
              Reports by Category
            </h3>
            <p className="text-xs text-slate-500">
              Distribution of lost &amp; found belongings across Kaveri University.
            </p>
            <div className="mt-5 space-y-3">
              {categoryStats.map((row) => {
                const total = Math.max(1, lostItems.length + foundItems.length);
                const pct = Math.round((row.count / total) * 100);
                return (
                  <div key={row.category}>
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{row.category}</span>
                      <span>
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full campus-gradient transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900">
              Workflow Status Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              Current lifecycle distribution across all 6 item statuses.
            </p>
            <div className="mt-5 space-y-3.5">
              {statusStats.map((row) => {
                const total = Math.max(1, lostItems.length + foundItems.length);
                const pct = Math.round((row.count / total) * 100);
                return (
                  <div
                    key={row.status}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
                  >
                    <StatusBadge status={row.status} />
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-slate-900">{row.count}</span>
                      <span className="ml-1.5 text-xs text-slate-500">({pct}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: ACTIVITY LOGS */}
      {activeTab === 'activity-logs' && (
        <div className="mt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">
              Administrator Activity Logs
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              All administrative actions are recorded for audit and accountability.
            </p>
            {activityLogs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <Logs className="mx-auto h-10 w-10 text-slate-300 mb-3" />
                <p className="text-sm text-slate-600">
                  No admin activity recorded yet.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                        Time
                      </th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                        Admin
                      </th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                        Action
                      </th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                        Entity
                      </th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activityLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/50 transition">
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-xs font-medium text-slate-800">
                          {log.adminName}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700">
                          {log.action}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 capitalize">
                          {log.entityType}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {log.details}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: MANAGE USERS */}
      {activeTab === 'manage-users' && (
        <div className="mt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">
              Manage Users
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              View registered users and their roles. Only administrators can modify account
              status.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                      Name
                    </th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                      University ID
                    </th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                      Email
                    </th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                      Department
                    </th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">
                      Role
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentUser?.role === 'admin'
                    ? Object.values(currentUser) // placeholder; real users come from context
                    : []
                  }
                  {/* Render users from context via PortalContext state — but users array not exposed.
                      Showing current admin's own info for structure; full user list requires exposing
                      users from context. Displaying a helpful empty state instead. */}
                  <tr>
                    <td colSpan="5" className="px-4 py-8 text-center">
                      <UserCircle2 className="mx-auto h-10 w-10 text-slate-300 mb-3" />
                      <p className="text-sm text-slate-600">
                        User list requires backend user enumeration. Contact system administrator
                        to manage accounts.
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: ANNOUNCEMENTS */}
      {activeTab === 'announcements' && (
        <div className="mt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">
              Campus Announcements
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Send announcements to all students or notify specific users about claims and item
              recovery.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-5">
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  Send Announcement
                </h4>
                <form className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Title</label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                      placeholder="e.g., Winter break custody desk hours"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Message</label>
                    <textarea
                      rows={3}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
                      placeholder="Type your announcement..."
                    />
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-xl campus-gradient px-4 py-2 text-xs font-bold text-white hover:opacity-95"
                    disabled={true}
                    title="Requires backend notification service"
                  >
                    <Bell className="h-4 w-4" /> Send Announcement (Demo)
                  </button>
                </form>
                <p className="mt-3 text-xs text-slate-500">
                  Full announcement broadcasting requires a configured notification provider.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  Recent Notifications Sent
                </h4>
                <div className="space-y-3">
                  {claims.slice(0, 3).map((claim) => (
                    <div
                      key={claim.id}
                      className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100"
                    >
                      <div className="flex-1">
                        <p className="text-xs font-bold text-slate-900">
                          Claim status: {claim.status}
                        </p>
                        <p className="text-xs text-slate-600">
                          {claim.foundItemName} — {claim.claimantName}
                        </p>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {new Date(claim.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
