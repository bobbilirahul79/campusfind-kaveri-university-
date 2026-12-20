# CampusFind – Competitor Analysis

## Research Limitations

Web access was unavailable during this analysis, so findings are based on publicly known
industry patterns for lost-and-found platforms (Troov, Chargerback, Boomerang) and university
portal conventions. No proprietary source code or branding was copied. CampusFind maintains an
original identity.

## Feature Comparison

| Feature | Existing Platforms (Troov, Chargerback, Boomerang) | CampusFind |
|---|---|---|
| Lost item reporting | Web/mobile forms with photo upload | ✅ Implemented (photo + validation) |
| Found item reporting | Found-item logging with custody tracking | ✅ Implemented (custody location) |
| Advanced search | Keyword + category filters | ✅ Implemented (debounced search + filters + pagination) |
| Claim verification | Admin-mediated ownership verification | ✅ Implemented (private identifying details) |
| Student dashboard | Report tracking and status | ✅ Implemented (lost/found/claims/notifications) |
| Admin dashboard | Moderation, approval, reporting | ✅ Implemented (RBAC, claims, reports, stats, logs) |
| Notifications | Email + in-app notifications | ✅ Implemented (in-app, unread count, mark as read) |
| Mobile responsiveness | Responsive web or native apps | ✅ Implemented (Tailwind responsive design) |
| Privacy protection | PII masking, admin-only access | ✅ Implemented (public-safe views, RLS, signed URLs) |
| Recovery tracking | Status lifecycle (reported → returned) | ✅ Implemented (visual recovery timeline) |

## Features Existing Platforms Implement Well

1. **Photo-first reporting** – Most platforms make item photographs central to the report, which
   aids visual identification. CampusFind matches this with mandatory/optional photo upload,
   preview, and 5 MB size validation.

2. **Custody tracking** – Enterprise platforms track which office holds each found item.
   CampusFind implements this via the `custody_location` field on found items.

3. **Admin-mediated claims** – Ownership is never auto-approved; an administrator reviews claim
   evidence against hidden verification clues. CampusFind implements this exact workflow.

4. **Status lifecycle** – Platforms use clear statuses (reported → matched → claimed → returned).
   CampusFind uses: Reported → Under Review → Matched → Claim Pending → Approved → Returned → Closed.

## Common Usability Problems Observed

1. **No public-safe views** – Some platforms expose reporter contact info in public listings,
   creating privacy risks. CampusFind strips PII via database views and context-level sanitization.

2. **No demo mode** – Many platforms require live backend credentials before any preview.
   CampusFind works immediately in localStorage demo mode with realistic sample data.

3. **Weak mobile experience** – Some university portals are desktop-only. CampusFind uses
   responsive Tailwind design with a mobile drawer navigation.

4. **No reference numbers** – Users often lack a short, memorable handle for their report.
   CampusFind generates `KU-LF-{TYPE}-{DATE}-{RANDOM}` reference numbers for every report and claim.

## Features Missing from University-Specific Solutions

1. **QR reference codes** – Quick scanning of a reference number at the custody desk speeds
   up physical handover. CampusFind generates QR codes for every report reference.

2. **Smart item matching** – Cross-matching lost and found records by category/location/date
   to suggest potential matches before a claim is filed. CampusFind shows possible matches
   on the item detail page.

3. **Visual recovery tracking** – A step-by-step timeline showing where an item is in the
   recovery process. CampusFind renders this on every item detail page.

4. **Activity logs** – Audit trail of administrator actions for accountability. CampusFind
   logs admin actions (approvals, rejections, status changes).

## Opportunities to Make CampusFind Better

- **Role-gated admin portal** – Strict separation between student and admin interfaces,
  with Supabase RLS enforcing authorization at the database level.
- **Hybrid backend** – Works fully offline/demo with localStorage, and connects to live
  Supabase (Auth + PostgreSQL + Storage) when credentials are configured.
- **Privacy-by-design** – Public database views exclude emails, university IDs, and private
  verification details by default.

## Original CampusFind Identity

CampusFind uses a deep blue + purple color scheme, Inter typography, subtle shadows, rounded
cards, and a compass-mark logo. No existing platform's branding, source code, or design was
copied.
