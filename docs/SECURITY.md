# CampusFind – Security Documentation

## Overview

Security is a core requirement for CampusFind, a university lost-and-found portal that handles
student personally identifiable information (PII). This document describes the security
architecture, controls, and privacy protections.

## Authentication

- **Provider**: Supabase Auth (handles registration, login, password reset, session management).
- **Password storage**: Never stored by CampusFind. Supabase Auth uses bcrypt hashing.
- **Session persistence**: Enabled via `persistSession: true` and `autoRefreshToken: true`.
- **Protected routes**: Student routes require authentication; admin routes require the
  `admin` role.
- **Role escalation prevention**: Users cannot grant themselves admin privileges. The `role`
  column is server-controlled; the frontend never trusts a browser-supplied role.

## Authorization (RBAC)

| Role | Can |
|---|---|
| Student | View own reports/claims, submit reports/claims, edit own eligible reports, view public listings |
| Admin | View all reports/claims, approve/reject claims, update item statuses, view activity logs |

Administrative actions are verified using:
- Frontend role checks (`currentUser.role === 'admin'`)
- Supabase Row Level Security (RLS) policies at the database level
- The `public.is_admin()` SQL function (SECURITY DEFINER)

## Row Level Security (RLS)

All tables have RLS enabled:

- **users**: Users read own profile; admins read all. Users insert own profile only.
- **lost_items / found_items**: Owners and admins read full rows. Public-safe views exclude PII.
  - Insert: only authenticated user matching `user_id`
  - Update/Delete: owner (while status is Reported/Under Review) or admin
- **claim_requests**: Claimants read own claims; admins read all. Only admins update/review.
- **notifications**: Users read/update own notifications; admins insert/read all.

## Public-Safe Views

Two database views strip PII from public listings:

- `public.public_lost_items` – excludes `reporter_name`, `reporter_university_id`,
  `contact_email`, `private_identifying_details`, `user_id`
- `public.public_found_items` – excludes `reporter_name`, `contact_email`,
  `private_verification_notes`, `user_id`

The frontend `getSafeItemView()` function additionally sanitizes PII client-side for
non-owners/non-admins.

## Storage Security

- **Bucket**: `item-images` (public read, authenticated upload only)
- **File size limit**: 5 MB
- **MIME type validation**: image/jpeg, image/png, image/webp (enforced client and server)
- **Private evidence**: Claim supporting evidence is stored privately; signed URLs generated
  only when authorized
- **No service-role key in frontend**: Only the Supabase anon/public key is exposed in
  `VITE_SUPABASE_ANON_KEY`. The service-role key must never be in frontend env vars.

## Input Validation

- Report forms: required fields, min-length checks, email regex, university ID format,
  date-not-in-future
- Image uploads: MIME type and file size validation before selection
- Claim forms: minimum 15 characters for identifying details
- All user input is sanitized before display (React's automatic XSS protection)

## Environment Variables

| Variable | Purpose | Exposure |
|---|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL | Frontend (safe, public) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key | Frontend (safe, public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin API key | **Backend only** – never in frontend |

Create `.env` from `.env.example` and fill in your Supabase credentials. Never commit `.env`.

## Security Checklist

- [x] Supabase Auth handles passwords (not stored by app)
- [x] RLS policies on all tables
- [x] Public-safe database views exclude PII
- [x] Role-based access control (student vs admin)
- [x] Image MIME type + size validation (5 MB max)
- [x] No service-role key in frontend
- [x] Duplicate claim prevention (one pending claim per item per user)
- [x] Admin action logging (activity logs)
- [x] Protected routes (auth + role checks)
- [x] Secure session handling (Supabase Auth)

## Reporting Security Concerns

Contact the Kaveri University Lost & Found Desk at lostfound@kaveri.edu.in for security
concerns or vulnerabilities.
