export const ITEM_CATEGORIES = [
  'Mobile phones',
  'Bags',
  'Books and notebooks',
  'ID cards',
  'Keys',
  'Wallets',
  'Watches',
  'Earphones',
  'Water bottles',
  'Other belongings',
];

export const ITEM_STATUSES = [
  'Reported',
  'Under Review',
  'Matched',
  'Claim Pending',
  'Returned',
  'Closed',
];

export const CAMPUS_LOCATIONS = [
  'Central Library – Ground Floor',
  'Central Library – 2nd Floor',
  'Academic Block A – Seminar Hall',
  'Academic Block B – Room 204',
  'Academic Block C – Computer Labs',
  'Engineering Lab Complex',
  'Main Student Cafeteria',
  'Main Auditorium',
  'Sports Complex – Indoor Court',
  'Campus Shuttle Bay',
  'Hostel Block H3 Courtyard',
  'Admin Block & Security Gate 1',
];

export const STATUS_META = {
  Reported: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500',
    description: 'Report logged and visible on CampusFind.',
  },
  'Under Review': {
    badge: 'bg-purple-50 text-purple-700 border-purple-200',
    dot: 'bg-purple-500',
    description: 'Campus security & portal moderators are reviewing details.',
  },
  Matched: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-500',
    description: 'Potential match identified between lost & found records.',
  },
  'Claim Pending': {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
    description: 'Ownership claim submitted and awaiting admin verification.',
  },
  Returned: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
    description: 'Verified and safely handed back to the rightful owner.',
  },
  Closed: {
    badge: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
    description: 'Case archived or cancelled.',
  },
};

export const CATEGORY_META = {
  'Mobile phones': { color: 'from-blue-500 to-indigo-600', light: 'bg-blue-50 text-blue-700' },
  Bags: { color: 'from-purple-500 to-indigo-600', light: 'bg-purple-50 text-purple-700' },
  'Books and notebooks': { color: 'from-sky-500 to-blue-600', light: 'bg-sky-50 text-sky-700' },
  'ID cards': { color: 'from-indigo-500 to-purple-600', light: 'bg-indigo-50 text-indigo-700' },
  Keys: { color: 'from-violet-500 to-purple-600', light: 'bg-violet-50 text-violet-700' },
  Wallets: { color: 'from-blue-600 to-violet-600', light: 'bg-blue-50 text-blue-700' },
  Watches: { color: 'from-purple-600 to-fuchsia-600', light: 'bg-purple-50 text-purple-700' },
  Earphones: { color: 'from-cyan-500 to-blue-600', light: 'bg-cyan-50 text-cyan-700' },
  'Water bottles': { color: 'from-indigo-500 to-blue-600', light: 'bg-indigo-50 text-indigo-700' },
  'Other belongings': { color: 'from-slate-600 to-indigo-600', light: 'bg-slate-100 text-slate-700' },
};

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const EDITABLE_STATUSES = ['Reported', 'Under Review'];

/**
 * Generates a unique campus reference number for a report.
 * Format: KU-LF-{TYPE}-{YYYYMMDD}-{RANDOM4}
 * Example: KU-LF-LOST-20261215-A1B2
 */
export function generateReferenceNumber(type) {
  const typeCode = type === 'lost' ? 'LOST' : 'FOUND';
  const today = new Date();
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).toUpperCase().slice(0, 4);
  return `KU-LF-${typeCode}-${dateStr}-${random}`;
}

export const PAGE_SIZE = 12;

export const DEMO_NOTICE = 'Demonstration data — sample records for preview only.';
