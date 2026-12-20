import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  SAMPLE_CLAIMS,
  SAMPLE_FOUND_ITEMS,
  SAMPLE_LOST_ITEMS,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_USERS,
} from '../data/sampleData';
import { EDITABLE_STATUSES, generateReferenceNumber } from '../lib/constants';
import { getCategoryArtwork } from '../lib/itemArtwork';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const STORAGE_KEY = 'campusfind_kaveri_portal_v1';

const PortalContext = createContext(null);

function createId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function loadInitialDemoState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.lostItems) && Array.isArray(parsed.foundItems)) {
        return parsed;
      }
    }
  } catch {
    // Ignore corrupt local storage and reset to defaults
  }

  return {
    users: SAMPLE_USERS,
    currentUser: SAMPLE_USERS[0], // Signed in as student Ananya Sharma for immediate demo exploration
    lostItems: SAMPLE_LOST_ITEMS,
    foundItems: SAMPLE_FOUND_ITEMS,
    claims: SAMPLE_CLAIMS,
    notifications: SAMPLE_NOTIFICATIONS,
    activityLogs: [],
  };
}

/**
 * Security sanitizer: strips PII (emails, university IDs, reporter names) and
 * hidden identifying details when the viewer is not the owner or an admin.
 */
export function getSafeItemView(item, currentUser) {
  const isOwner = Boolean(currentUser && item.userId && currentUser.id === item.userId);
  const isAdmin = Boolean(currentUser && currentUser.role === 'admin');
  const canViewSensitive = isOwner || isAdmin;

  return {
    id: item.id,
    type: item.type,
    referenceNumber: item.referenceNumber || null,
    userId: item.userId,
    itemName: item.itemName,
    category: item.category,
    description: item.description,
    date: item.date,
    location: item.location,
    custodyLocation: item.custodyLocation || null,
    imageUrl: item.imageUrl || getCategoryArtwork(item.category, item.itemName),
    status: item.status,
    isApproved: item.isApproved,
    createdAt: item.createdAt,
    canViewSensitive,
    isOwner,
    // Private fields only populated for owner or admin
    privateDetails: canViewSensitive ? item.privateDetails : null,
    reporterName: canViewSensitive ? item.reporterName : 'Verified Campus Member',
    reporterUniversityId: canViewSensitive ? item.reporterUniversityId : 'Hidden for Privacy',
    contactEmail: canViewSensitive ? item.contactEmail : 'Protected via CampusFind Desk',
    adminNotes: canViewSensitive ? item.adminNotes : null,
  };
}

export function PortalProvider({ children }) {
  const [state, setState] = useState(loadInitialDemoState);
  const [toasts, setToasts] = useState([]);
  const [supabaseReady, setSupabaseReady] = useState(false);

  // Persist demo state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Handle storage quota gracefully
    }
  }, [state]);

  // Optional Supabase session & live sync when env vars are configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let active = true;
    async function syncFromSupabase() {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const authUser = sessionData?.session?.user;

        const [{ data: lostRows }, { data: foundRows }] = await Promise.all([
          supabase.from('public_lost_items').select('*').order('created_at', { ascending: false }),
          supabase.from('public_found_items').select('*').order('created_at', { ascending: false }),
        ]);

        if (!active) return;
        setSupabaseReady(true);

        if (authUser) {
          const { data: profile } = await supabase
            .from('users')
            .select('*')
            .eq('id', authUser.id)
            .single();

          if (profile && active) {
            setState((prev) => ({
              ...prev,
              currentUser: {
                id: profile.id,
                fullName: profile.full_name,
                universityId: profile.university_id,
                email: profile.email,
                department: profile.department,
                phone: profile.phone,
                role: profile.role,
              },
            }));
          }
        }

        if (lostRows && foundRows && active) {
          setState((prev) => ({
            ...prev,
            lostItems: lostRows.length
              ? lostRows.map((r) => ({
                  id: r.id,
                  type: 'lost',
                  referenceNumber: r.reference_number || null,
                  userId: r.user_id || null,
                  itemName: r.item_name,
                  category: r.category,
                  description: r.description,
                  privateDetails: r.private_identifying_details || '',
                  date: r.lost_date,
                  location: r.lost_location,
                  imageUrl: r.image_url || getCategoryArtwork(r.category, r.item_name),
                  reporterName: r.reporter_name || 'Verified Student',
                  reporterUniversityId: r.reporter_university_id || 'Protected',
                  contactEmail: r.contact_email || 'Protected',
                  status: r.status,
                  isApproved: true,
                  createdAt: r.created_at,
                }))
              : prev.lostItems,
            foundItems: foundRows.length
              ? foundRows.map((r) => ({
                  id: r.id,
                  type: 'found',
                  referenceNumber: r.reference_number || null,
                  userId: r.user_id || null,
                  itemName: r.item_name,
                  category: r.category,
                  description: r.description,
                  privateDetails: r.private_verification_notes || '',
                  date: r.found_date,
                  location: r.found_location,
                  custodyLocation: r.custody_location,
                  imageUrl: r.image_url || getCategoryArtwork(r.category, r.item_name),
                  reporterName: r.reporter_name || 'Campus Finder',
                  reporterUniversityId: 'Protected',
                  contactEmail: r.contact_email || 'Protected',
                  status: r.status,
                  isApproved: true,
                  createdAt: r.created_at,
                }))
              : prev.foundItems,
          }));
        }
      } catch {
        setSupabaseReady(false);
      }
    }

    syncFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const pushToast = useCallback((message, variant = 'success') => {
    const id = createId('toast');
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addNotification = useCallback((userId, title, message, type = 'system', relatedItemId = null) => {
    if (!userId) return;
    const notif = {
      id: createId('notif'),
      userId,
      title,
      message,
      type,
      relatedItemId,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      notifications: [notif, ...prev.notifications],
    }));
  }, []);

  // Auth Actions
  const login = useCallback(
    async ({ email, password, expectedRole }) => {
      const cleanEmail = email.trim().toLowerCase();

      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) return { ok: false, error: error.message };

        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single();

        if (!profile) return { ok: false, error: 'User profile record not found.' };
        if (expectedRole && profile.role !== expectedRole) {
          await supabase.auth.signOut();
          return {
            ok: false,
            error: `Access denied: This account does not have ${expectedRole} privileges.`,
          };
        }

        const mapped = {
          id: profile.id,
          fullName: profile.full_name,
          universityId: profile.university_id,
          email: profile.email,
          department: profile.department,
          role: profile.role,
        };
        setState((prev) => ({ ...prev, currentUser: mapped }));
        pushToast(`Welcome back, ${mapped.fullName}`);
        return { ok: true, user: mapped };
      }

      // Demo mode auth lookup
      const matched = state.users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!matched) {
        return {
          ok: false,
          error: 'No account found for that Kaveri University email. Use a demo quick sign-in or register.',
        };
      }
      if (expectedRole && matched.role !== expectedRole) {
        return {
          ok: false,
          error: `Role mismatch: "${matched.email}" is a ${matched.role} account.`,
        };
      }

      setState((prev) => ({ ...prev, currentUser: matched }));
      pushToast(`Signed in as ${matched.fullName}`);
      return { ok: true, user: matched };
    },
    [state.users, pushToast]
  );

  const registerStudent = useCallback(
    async ({ fullName, universityId, email, department, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanUid = universityId.trim().toUpperCase();

      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
        });
        if (error) return { ok: false, error: error.message };

        const newProfile = {
          id: data.user.id,
          full_name: fullName.trim(),
          university_id: cleanUid,
          email: cleanEmail,
          department: department.trim() || 'Undergraduate Studies',
          role: 'student',
        };
        const { error: profileErr } = await supabase.from('users').insert(newProfile);
        if (profileErr) return { ok: false, error: profileErr.message };

        const mapped = {
          id: newProfile.id,
          fullName: newProfile.full_name,
          universityId: newProfile.university_id,
          email: newProfile.email,
          department: newProfile.department,
          role: 'student',
        };
        setState((prev) => ({ ...prev, currentUser: mapped }));
        pushToast('Kaveri University student account created!');
        return { ok: true, user: mapped };
      }

      if (state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      if (state.users.some((u) => u.universityId.toUpperCase() === cleanUid)) {
        return { ok: false, error: 'This University ID is already registered.' };
      }

      const newUser = {
        id: createId('stu'),
        fullName: fullName.trim(),
        universityId: cleanUid,
        email: cleanEmail,
        department: department.trim() || 'General Engineering',
        phone: 'Not provided',
        role: 'student',
      };

      setState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
        currentUser: newUser,
      }));
      addNotification(
        newUser.id,
        'Welcome to CampusFind – Kaveri University',
        'Your student account is active. You can report lost/found items and track claims.',
        'system'
      );
      pushToast(`Welcome to CampusFind, ${newUser.fullName}!`);
      return { ok: true, user: newUser };
    },
    [state.users, addNotification, pushToast]
  );

  const demoSignIn = useCallback(
    (role = 'student') => {
      const target =
        role === 'admin'
          ? state.users.find((u) => u.role === 'admin')
          : state.users.find((u) => u.role === 'student');
      if (!target) return;
      setState((prev) => ({ ...prev, currentUser: target }));
      pushToast(`Switched to ${target.role === 'admin' ? 'Admin' : 'Student'}: ${target.fullName}`);
    },
    [state.users, pushToast]
  );

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setState((prev) => ({ ...prev, currentUser: null }));
    pushToast('You have been signed out.', 'info');
  }, [pushToast]);

  // Item Reporting
  const submitReport = useCallback(
    async (mode, payload) => {
      const nowIso = new Date().toISOString();
      const userId = state.currentUser?.id || null;
      const fallbackArt = getCategoryArtwork(payload.category, payload.itemName);

      let uploadedUrl = payload.imageDataUrl || fallbackArt;

      if (isSupabaseConfigured && supabase && payload.imageFile) {
        const ext = payload.imageFile.name.split('.').pop();
        const filePath = `${mode}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from('item-images')
          .upload(filePath, payload.imageFile);
        if (!uploadErr) {
          const { data: urlData } = supabase.storage.from('item-images').getPublicUrl(filePath);
          uploadedUrl = urlData.publicUrl;
        }
      }

      const newItem = {
        id: createId(mode),
        type: mode,
        referenceNumber: generateReferenceNumber(mode),
        userId,
        itemName: payload.itemName.trim(),
        category: payload.category,
        description: payload.description.trim(),
        privateDetails: (payload.privateDetails || '').trim(),
        date: payload.date,
        location: payload.location,
        custodyLocation:
          mode === 'found'
            ? payload.custodyLocation || 'Campus Security Desk – Gate 1'
            : undefined,
        imageUrl: uploadedUrl,
        reporterName: payload.reporterName.trim(),
        reporterUniversityId: (payload.universityId || 'Campus Finder').trim(),
        contactEmail: payload.contactEmail.trim().toLowerCase(),
        status: 'Reported',
        isApproved: true,
        adminNotes: '',
        createdAt: nowIso,
      };

      if (isSupabaseConfigured && supabase && userId) {
        const table = mode === 'lost' ? 'lost_items' : 'found_items';
        const row =
          mode === 'lost'
            ? {
                user_id: userId,
                reference_number: newItem.referenceNumber,
                item_name: newItem.itemName,
                category: newItem.category,
                description: newItem.description,
                private_identifying_details: newItem.privateDetails,
                lost_date: newItem.date,
                lost_location: newItem.location,
                image_url: uploadedUrl,
                reporter_name: newItem.reporterName,
                reporter_university_id: newItem.reporterUniversityId,
                contact_email: newItem.contactEmail,
                status: 'Reported',
              }
            : {
                user_id: userId,
                reference_number: newItem.referenceNumber,
                item_name: newItem.itemName,
                category: newItem.category,
                description: newItem.description,
                private_verification_notes: newItem.privateDetails,
                found_date: newItem.date,
                found_location: newItem.location,
                custody_location: newItem.custodyLocation,
                image_url: uploadedUrl,
                reporter_name: newItem.reporterName,
                contact_email: newItem.contactEmail,
                status: 'Reported',
              };
        await supabase.from(table).insert(row);
      }

      setState((prev) => ({
        ...prev,
        lostItems: mode === 'lost' ? [newItem, ...prev.lostItems] : prev.lostItems,
        foundItems: mode === 'found' ? [newItem, ...prev.foundItems] : prev.foundItems,
      }));

      if (userId) {
        addNotification(
          userId,
          `Report Confirmation: ${mode === 'lost' ? 'Lost' : 'Found'} Item Submitted`,
          `"${newItem.itemName}" has been published to CampusFind with your contact info protected.`,
          'report_confirmation',
          newItem.id
        );
      }

      pushToast(
        `${mode === 'lost' ? 'Lost' : 'Found'} item report submitted successfully!`
      );
      return newItem;
    },
    [state.currentUser, addNotification, pushToast]
  );

  // Student Edit / Cancel Eligible Report
  const editMyReport = useCallback(
    (type, id, updates) => {
      const user = state.currentUser;
      if (!user) return { ok: false, error: 'Please sign in first.' };

      const listKey = type === 'lost' ? 'lostItems' : 'foundItems';
      const target = state[listKey].find((i) => i.id === id);
      if (!target) return { ok: false, error: 'Report not found.' };
      if (target.userId !== user.id && user.role !== 'admin') {
        return { ok: false, error: 'You can only edit your own reports.' };
      }
      if (!EDITABLE_STATUSES.includes(target.status) && user.role !== 'admin') {
        return { ok: false, error: `Cannot edit report once status is "${target.status}".` };
      }

      setState((prev) => ({
        ...prev,
        [listKey]: prev[listKey].map((item) =>
          item.id === id
            ? {
                ...item,
                itemName: updates.itemName.trim(),
                category: updates.category,
                description: updates.description.trim(),
                location: updates.location,
                privateDetails: (updates.privateDetails ?? item.privateDetails).trim(),
              }
            : item
        ),
      }));
      pushToast('Report updated successfully.');
      return { ok: true };
    },
    [state, pushToast]
  );

  const cancelMyReport = useCallback(
    (type, id) => {
      const user = state.currentUser;
      if (!user) return { ok: false, error: 'Please sign in first.' };

      const listKey = type === 'lost' ? 'lostItems' : 'foundItems';
      const target = state[listKey].find((i) => i.id === id);
      if (!target) return { ok: false, error: 'Report not found.' };
      if (target.userId !== user.id && user.role !== 'admin') {
        return { ok: false, error: 'Unauthorized action.' };
      }
      if (!EDITABLE_STATUSES.includes(target.status) && user.role !== 'admin') {
        return { ok: false, error: 'Only Reported or Under Review items can be cancelled.' };
      }

      setState((prev) => ({
        ...prev,
        [listKey]: prev[listKey].map((item) =>
          item.id === id ? { ...item, status: 'Closed' } : item
        ),
      }));
      addNotification(
        user.id,
        'Report Cancelled',
        `Your report for "${target.itemName}" has been closed.`,
        'system',
        id
      );
      pushToast('Report cancelled and closed.', 'info');
      return { ok: true };
    },
    [state, addNotification, pushToast]
  );

  // Claim Request System
  const submitClaimRequest = useCallback(
    ({ foundItemId, identifyingDetails, proofNote }) => {
      const user = state.currentUser;
      if (!user) return { ok: false, error: 'Please sign in as a student to submit a claim.' };

      const foundItem = state.foundItems.find((f) => f.id === foundItemId);
      if (!foundItem) return { ok: false, error: 'Found item not found.' };
      if (['Returned', 'Closed'].includes(foundItem.status)) {
        return { ok: false, error: 'This item is already returned or closed.' };
      }

      const duplicate = state.claims.some(
        (c) =>
          c.foundItemId === foundItemId &&
          c.claimantUserId === user.id &&
          c.status === 'Pending'
      );
      if (duplicate) {
        return { ok: false, error: 'You already have a pending claim request for this item.' };
      }

      const claim = {
        id: createId('claim'),
        referenceNumber: `KU-LF-CLM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).toUpperCase().slice(0, 4)}`,
        foundItemId,
        foundItemName: foundItem.itemName,
        claimantUserId: user.id,
        claimantName: user.fullName,
        claimantUniversityId: user.universityId,
        claimantEmail: user.email,
        identifyingDetails: identifyingDetails.trim(),
        proofNote: (proofNote || '').trim(),
        status: 'Pending',
        adminReviewNotes: '',
        reviewedAt: null,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        claims: [claim, ...prev.claims],
        foundItems: prev.foundItems.map((item) =>
          item.id === foundItemId ? { ...item, status: 'Claim Pending' } : item
        ),
      }));

      addNotification(
        user.id,
        'Claim Request Submitted',
        `Your claim for "${foundItem.itemName}" has been sent to Kaveri University Admin for ownership verification.`,
        'claim_update',
        foundItemId
      );

      // Notify admins
      state.users
        .filter((u) => u.role === 'admin')
        .forEach((admin) => {
          addNotification(
            admin.id,
            'New Ownership Claim Pending',
            `${user.fullName} (${user.universityId}) submitted a claim for "${foundItem.itemName}".`,
            'claim_update',
            foundItemId
          );
        });

      pushToast('Claim request submitted! Admin will verify your identifying details.');
      return { ok: true, claim };
    },
    [state.currentUser, state.foundItems, state.claims, state.users, addNotification, pushToast]
  );

  // Admin Operations (strict RBAC)
  const requireAdmin = useCallback(() => {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
      pushToast('Unauthorized: Administrator login required.', 'error');
      return false;
    }
    return true;
  }, [state.currentUser, pushToast]);

  const adminUpdateItemStatus = useCallback(
    (type, itemId, nextStatus, adminNotes) => {
      if (!requireAdmin()) return;
      const listKey = type === 'lost' ? 'lostItems' : 'foundItems';
      const target = state[listKey].find((i) => i.id === itemId);
      if (!target) return;

      setState((prev) => ({
        ...prev,
        [listKey]: prev[listKey].map((item) =>
          item.id === itemId
            ? {
                ...item,
                status: nextStatus,
                adminNotes: adminNotes !== undefined ? adminNotes : item.adminNotes,
              }
            : item
        ),
      }));

      if (target.userId) {
        const notifType =
          nextStatus === 'Returned'
            ? 'recovery_confirmation'
            : nextStatus === 'Matched'
            ? 'admin_approval'
            : 'claim_update';
        addNotification(
          target.userId,
          `Item Status Updated: ${nextStatus}`,
          `Admin updated "${target.itemName}" to status "${nextStatus}".`,
          notifType,
          itemId
        );
      }
      pushToast(`Updated "${target.itemName}" to ${nextStatus}.`);

      adminAddActivityLog(
        'Status Update',
        `${type}_items`,
        itemId,
        `Admin changed status of "${target.itemName}" (${target.referenceNumber || target.id}) to "${nextStatus}".`
      );
    },
    [requireAdmin, state, addNotification, pushToast]
  );

  const adminModerateReport = useCallback(
    (type, itemId, approve) => {
      if (!requireAdmin()) return;
      const listKey = type === 'lost' ? 'lostItems' : 'foundItems';
      const target = state[listKey].find((i) => i.id === itemId);
      if (!target) return;

      setState((prev) => ({
        ...prev,
        [listKey]: prev[listKey].map((item) =>
          item.id === itemId
            ? {
                ...item,
                isApproved: approve,
                status: approve
                  ? item.status === 'Closed'
                    ? 'Reported'
                    : item.status
                  : 'Closed',
                adminNotes: approve
                  ? 'Verified & approved by CampusFind Admin.'
                  : 'Rejected / archived by CampusFind Admin.',
              }
            : item
        ),
      }));

      if (target.userId) {
        addNotification(
          target.userId,
          approve ? 'Report Approved by Admin' : 'Report Closed by Admin',
          approve
            ? `Your report "${target.itemName}" has been verified by the CampusFind Admin team.`
            : `Your report "${target.itemName}" was rejected or closed by Admin.`,
          'admin_approval',
          itemId
        );
      }

      pushToast(
        approve ? `Approved "${target.itemName}".` : `Rejected & closed "${target.itemName}".`,
        approve ? 'success' : 'info'
      );

      adminAddActivityLog(
        approve ? 'Report Approved' : 'Report Rejected',
        `${type}_items`,
        itemId,
        `Admin ${approve ? 'approved' : 'rejected'} report "${target.itemName}" (${target.referenceNumber || target.id}).`
      );
    },
    [requireAdmin, state, addNotification, pushToast]
  );

  const adminReviewClaim = useCallback(
    (claimId, decision, reviewNotes = '') => {
      if (!requireAdmin()) return;
      const claim = state.claims.find((c) => c.id === claimId);
      if (!claim) return;

      const nowIso = new Date().toISOString();
      const isApproved = decision === 'Approved';

      setState((prev) => ({
        ...prev,
        claims: prev.claims.map((c) => {
          if (c.id === claimId) {
            return {
              ...c,
              status: decision,
              adminReviewNotes:
                reviewNotes ||
                (isApproved
                  ? 'Ownership verified against hidden item details. Marked Returned.'
                  : 'Provided identifying characteristics did not match item record.'),
              reviewedAt: nowIso,
            };
          }
          // Auto-reject competing pending claims when an item is approved & returned
          if (isApproved && c.foundItemId === claim.foundItemId && c.status === 'Pending') {
            return {
              ...c,
              status: 'Rejected',
              adminReviewNotes: 'Another claimant verified ownership for this item.',
              reviewedAt: nowIso,
            };
          }
          return c;
        }),
        foundItems: prev.foundItems.map((item) => {
          if (item.id !== claim.foundItemId) return item;
          if (isApproved) {
            return {
              ...item,
              status: 'Returned',
              adminNotes: `Returned to ${claim.claimantName} (${claim.claimantUniversityId}).`,
            };
          }
          // If rejected and no other pending claims remain, revert Claim Pending -> Reported
          const otherPending = prev.claims.some(
            (c) => c.id !== claimId && c.foundItemId === item.id && c.status === 'Pending'
          );
          return {
            ...item,
            status: otherPending ? 'Claim Pending' : 'Reported',
          };
        }),
      }));

      addNotification(
        claim.claimantUserId,
        isApproved
          ? 'Claim Approved & Item Recovery Confirmed!'
          : 'Claim Request Rejected',
        isApproved
          ? `Your claim for "${claim.foundItemName}" was approved! Please collect it with your KU ID card; item status is now Returned.`
          : `Your claim for "${claim.foundItemName}" was rejected. ${reviewNotes || 'Details did not match our verification log.'}`,
        isApproved ? 'recovery_confirmation' : 'claim_update',
        claim.foundItemId
      );

      pushToast(
        isApproved
          ? `Claim approved! "${claim.foundItemName}" marked as Returned.`
          : `Claim rejected for "${claim.foundItemName}".`,
        isApproved ? 'success' : 'info'
      );

      adminAddActivityLog(
        isApproved ? 'Claim Approved' : 'Claim Rejected',
        'claim_requests',
        claimId,
        `Admin ${isApproved ? 'approved' : 'rejected'} claim for "${claim.foundItemName}" by ${claim.claimantName}.`
      );
    },
    [requireAdmin, state.claims, addNotification, pushToast]
  );

  const adminAddActivityLog = useCallback(
    (action, entityType, entityId, details) => {
      if (!requireAdmin()) return;
      const log = {
        id: createId('log'),
        adminId: state.currentUser?.id || null,
        adminName: state.currentUser?.fullName || 'Unknown Admin',
        action,
        entityType,
        entityId,
        details,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        activityLogs: [log, ...prev.activityLogs].slice(0, 500),
      }));
    },
    [requireAdmin, state.currentUser]
  );

  // Notifications
  const markNotificationRead = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => {
      if (!prev.currentUser) return prev;
      return {
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.userId === prev.currentUser.id ? { ...n, isRead: true } : n
        ),
      };
    });
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      users: SAMPLE_USERS,
      currentUser: SAMPLE_USERS[0],
      lostItems: SAMPLE_LOST_ITEMS,
      foundItems: SAMPLE_FOUND_ITEMS,
      claims: SAMPLE_CLAIMS,
      notifications: SAMPLE_NOTIFICATIONS,
      activityLogs: [],
    });
    pushToast('Demo dataset reset to fresh Kaveri University records.', 'info');
  }, [pushToast]);

  const userNotifications = useMemo(() => {
    if (!state.currentUser) return [];
    return state.notifications.filter((n) => n.userId === state.currentUser.id);
  }, [state.notifications, state.currentUser]);

  const unreadCount = useMemo(
    () => userNotifications.filter((n) => !n.isRead).length,
    [userNotifications]
  );

  const value = {
    currentUser: state.currentUser,
    lostItems: state.lostItems,
    foundItems: state.foundItems,
    claims: state.claims,
    notifications: userNotifications,
    unreadCount,
    toasts,
    supabaseReady,
    isSupabaseConfigured,
    dismissToast,
    pushToast,
    login,
    registerStudent,
    demoSignIn,
    logout,
    submitReport,
    editMyReport,
    cancelMyReport,
    submitClaimRequest,
    adminUpdateItemStatus,
    adminModerateReport,
    adminReviewClaim,
    adminAddActivityLog,
    activityLogs: state.activityLogs,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemoData,
  };

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
