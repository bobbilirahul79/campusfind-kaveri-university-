import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Edit3,
  FileText,
  HandHeart,
  LogIn,
  Mail,
  PackageSearch,
  Shield,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { EDITABLE_STATUSES } from '../lib/constants';
import { ClaimStatusBadge, StatusBadge } from '../components/StatusBadge';
import EditReportModal from '../components/EditReportModal';
import EditProfileModal from '../components/EditProfileModal';

export default function StudentDashboardPage() {
  const {
    currentUser,
    lostItems,
    foundItems,
    claims,
    notifications,
    unreadCount,
    cancelMyReport,
    markNotificationRead,
    markAllNotificationsRead,
    demoSignIn,
  } = usePortal();

  const [activeTab, setActiveTab] = useState('lost');
  const [editingItem, setEditingItem] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);

  const myLost = useMemo(
    () => (currentUser ? lostItems.filter((i) => i.userId === currentUser.id) : []),
    [lostItems, currentUser]
  );

  const myFound = useMemo(
    () => (currentUser ? foundItems.filter((i) => i.userId === currentUser.id) : []),
    [foundItems, currentUser]
  );

  const myClaims = useMemo(
    () => (currentUser ? claims.filter((c) => c.claimantUserId === currentUser.id) : []),
    [claims, currentUser]
  );

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <UserCircle2 className="mx-auto h-12 w-12 text-blue-600" />
          <h1 className="mt-3 text-2xl font-extrabold text-slate-900">
            Student Dashboard Access
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in with your Kaveri University student credentials to view your reports, claim
            requests, and notifications.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl campus-gradient px-5 py-2.5 text-sm font-bold text-white"
            >
              <LogIn className="h-4 w-4" /> Sign In / Register
            </Link>
            <button
              type="button"
              onClick={() => demoSignIn('student')}
              className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-100"
            >
              Demo Student Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderReportList = (items, type) => {
    if (items.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <PackageSearch className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-800">
            No {type === 'lost' ? 'lost' : 'found'} reports submitted yet.
          </p>
          <Link
            to={type === 'lost' ? '/report-lost' : '/report-found'}
            className="mt-4 inline-flex rounded-xl campus-gradient px-4 py-2 text-xs font-bold text-white"
          >
            Report {type === 'lost' ? 'Lost' : 'Found'} Item
          </Link>
        </div>
      );
    }

    return (
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => {
          const eligible = EDITABLE_STATUSES.includes(item.status);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.itemName}
                      className="h-14 w-14 rounded-xl border border-slate-200 object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">{item.itemName}</h3>
                      <p className="text-xs text-slate-500">
                        {item.category} • {item.date}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">{item.description}</p>
                <p className="mt-2 text-xs text-slate-500">
                  <strong>Location:</strong> {item.location}
                </p>
                {item.adminNotes && (
                  <p className="mt-2 rounded-lg bg-purple-50 px-3 py-1.5 text-xs text-purple-800">
                    <strong>Desk Note:</strong> {item.adminNotes}
                  </p>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <span className="text-[11px] font-medium text-slate-400">
                  {eligible
                    ? 'Eligible for editing or cancellation'
                    : `Locked in "${item.status}" stage`}
                </span>
                {eligible && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingItem(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => cancelMyReport(type, item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Student Profile Banner */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="campus-gradient px-6 py-6 text-white sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                <UserCircle2 className="h-8 w-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold sm:text-2xl">{currentUser.fullName}</h1>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    {currentUser.role}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-blue-100 sm:text-sm">
                  ID: <strong>{currentUser.universityId}</strong> • {currentUser.department}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to="/report-lost"
                className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-blue-800 shadow-sm hover:bg-blue-50"
              >
                + Report Lost
              </Link>
              <Link
                to="/report-found"
                className="rounded-xl border border-white/30 bg-purple-700/60 px-4 py-2 text-xs font-bold text-white hover:bg-purple-700"
              >
                + Report Found
              </Link>
              <button
                type="button"
                onClick={() => setEditingProfile(true)}
                className="rounded-xl border border-white/30 bg-purple-700/60 px-4 py-2 text-xs font-bold text-white hover:bg-purple-700"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit Profile
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 bg-slate-50/70 sm:grid-cols-4 sm:divide-y-0">
          <div className="p-4 text-center">
            <p className="text-2xl font-extrabold text-blue-700">{myLost.length}</p>
            <p className="text-xs font-semibold text-slate-500">My Lost Reports</p>
          </div>
          <div className="p-4 text-center">
            <p className="text-2xl font-extrabold text-purple-700">{myFound.length}</p>
            <p className="text-xs font-semibold text-slate-500">My Found Reports</p>
          </div>
          <div className="p-4 text-center">
            <p className="text-2xl font-extrabold text-indigo-700">{myClaims.length}</p>
            <p className="text-xs font-semibold text-slate-500">My Claim Requests</p>
          </div>
          <div className="p-4 text-center">
            <p className="text-2xl font-extrabold text-emerald-600">{unreadCount}</p>
            <p className="text-xs font-semibold text-slate-500">Unread Alerts</p>
          </div>
        </div>
      </div>

      {/* Student Profile Details Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-4 w-4 text-blue-600" />
            <strong>Email:</strong> {currentUser.email}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Shield className="h-4 w-4 text-purple-600" />
            <strong>Privacy:</strong> Personal details masked on public listings
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'lost', label: `My Lost Reports (${myLost.length})`, icon: FileText },
          { id: 'found', label: `My Found Reports (${myFound.length})`, icon: PackageSearch },
          { id: 'claims', label: `My Claim Requests (${myClaims.length})`, icon: HandHeart },
          { id: 'notifications', label: `Notifications (${unreadCount} unread)`, icon: Bell },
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
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'lost' && renderReportList(myLost, 'lost')}
        {activeTab === 'found' && renderReportList(myFound, 'found')}

        {activeTab === 'claims' && (
          <div className="space-y-4">
            {myClaims.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <HandHeart className="mx-auto h-10 w-10 text-slate-300" />
                <p className="mt-3 text-sm font-bold text-slate-800">No Claim Requests Yet</p>
                <p className="mt-1 text-xs text-slate-500">
                  Browse found items and submit identifying details to claim your belonging.
                </p>
                <Link
                  to="/browse?type=found"
                  className="mt-4 inline-flex rounded-xl campus-gradient px-4 py-2 text-xs font-bold text-white"
                >
                  Browse Found Items
                </Link>
              </div>
            ) : (
              myClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {claim.foundItemName}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Submitted on {new Date(claim.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <ClaimStatusBadge status={claim.status} />
                  </div>
                  <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <strong>Submitted Ownership Proof:</strong> {claim.identifyingDetails}
                  </p>
                  {claim.adminReviewNotes && (
                    <p className="mt-2 rounded-xl border border-purple-100 bg-purple-50 p-3 text-xs text-purple-900">
                      <strong>Admin Review Remarks:</strong> {claim.adminReviewNotes}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">Activity Notifications</h2>
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-purple-600"
              >
                <CheckCheck className="h-4 w-4" /> Mark all as read
              </button>
            </div>
            {notifications.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No notifications yet.</p>
            ) : (
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`cursor-pointer rounded-xl border p-4 transition ${
                      n.isRead
                        ? 'border-slate-100 bg-slate-50/70'
                        : 'border-blue-200 bg-blue-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">{n.title}</p>
                      <span className="text-[11px] text-slate-400">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{n.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <EditReportModal item={editingItem} onClose={() => setEditingItem(null)} />
      {editingProfile && (
        <EditProfileModal
          user={currentUser}
          onClose={() => setEditingProfile(false)}
        />
      )}
    </div>
  );
}
