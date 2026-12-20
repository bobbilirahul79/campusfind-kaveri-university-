# CampusFind – Database Documentation

## Schema Overview

The CampusFind database runs on Supabase (PostgreSQL). The schema is defined in
`supabase/schema.sql` and seed data in `supabase/seed.sql`.

## Tables

### 1. `public.users` (Profiles)

Maps to Supabase `auth.users`. Stores student/admin profile data.

| Column | Type | Notes |
|---|---|---|
| id | UUID | PK, references auth.users(id) |
| full_name | TEXT | NOT NULL |
| university_id | TEXT | NOT NULL, UNIQUE |
| email | TEXT | NOT NULL, UNIQUE |
| department | TEXT | Default 'Computer Science & Engineering' |
| phone | TEXT | |
| role | user_role ENUM | 'student' or 'admin', default 'student' |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | |

### 2. `public.lost_items`

Reports of items lost by students.

| Column | Type | Notes |
|---|---|---|
| id | UUID | PK, default gen_random_uuid() |
| user_id | UUID | FK → users(id), ON DELETE SET NULL |
| reference_number | TEXT | NOT NULL, UNIQUE (e.g., KU-LF-LOST-20261214-A1B2) |
| item_name | TEXT | NOT NULL |
| category | TEXT | CHECK constraint (10 categories) |
| description | TEXT | NOT NULL |
| private_identifying_details | TEXT | Hidden from public |
| lost_date | DATE | NOT NULL |
| lost_location | TEXT | NOT NULL |
| image_url | TEXT | |
| reporter_name | TEXT | NOT NULL, hidden from public |
| reporter_university_id | TEXT | NOT NULL, hidden from public |
| contact_email | TEXT | NOT NULL, hidden from public |
| status | item_status ENUM | Default 'Reported' |
| is_approved | BOOLEAN | Default TRUE |
| admin_notes | TEXT | |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | |

### 3. `public.found_items`

Reports of items found on campus.

| Column | Type | Notes |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → users(id), ON DELETE SET NULL |
| reference_number | TEXT | NOT NULL, UNIQUE |
| item_name | TEXT | NOT NULL |
| category | TEXT | CHECK constraint |
| description | TEXT | NOT NULL |
| private_verification_notes | TEXT | Hidden from public; used for claim verification |
| found_date | DATE | NOT NULL |
| found_location | TEXT | NOT NULL |
| custody_location | TEXT | Default 'Campus Security & Lost-Found Desk' |
| image_url | TEXT | |
| reporter_name | TEXT | NOT NULL, hidden from public |
| contact_email | TEXT | NOT NULL, hidden from public |
| status | item_status ENUM | Default 'Reported' |
| is_approved | BOOLEAN | Default TRUE |
| admin_notes | TEXT | |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | |

### 4. `public.claim_requests`

Ownership claims submitted by students for found items.

| Column | Type | Notes |
|---|---|---|
| id | UUID | PK |
| reference_number | TEXT | NOT NULL, UNIQUE |
| found_item_id | UUID | FK → found_items(id), ON DELETE CASCADE |
| claimant_user_id | UUID | FK → users(id), ON DELETE CASCADE |
| claimant_name | TEXT | NOT NULL |
| claimant_university_id | TEXT | NOT NULL |
| claimant_email | TEXT | NOT NULL |
| identifying_details | TEXT | NOT NULL; private ownership proof |
| proof_note | TEXT | Optional additional evidence |
| status | claim_status ENUM | 'Pending', 'Approved', 'Rejected' |
| admin_review_notes | TEXT | |
| reviewed_by | UUID | FK → users(id), ON DELETE SET NULL |
| reviewed_at | TIMESTAMPTZ | |
| created_at | TIMESTAMPTZ | |

### 5. `public.notifications`

In-app notifications for users.

| Column | Type | Notes |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → users(id), ON DELETE CASCADE |
| title | TEXT | NOT NULL |
| message | TEXT | NOT NULL |
| type | notification_type ENUM | report_confirmation, claim_update, admin_approval, recovery_confirmation, system |
| related_item_id | UUID | |
| is_read | BOOLEAN | Default FALSE |
| created_at | TIMESTAMPTZ | |

## Enums

- `user_role`: student, admin
- `item_status`: Reported, Under Review, Matched, Claim Pending, Returned, Closed
- `claim_status`: Pending, Approved, Rejected
- `notification_type`: report_confirmation, claim_update, admin_approval, recovery_confirmation, system

## Views

| View | Purpose |
|---|---|
| `public.public_lost_items` | Public-safe: excludes PII, shows only approved non-closed items |
| `public.public_found_items` | Public-safe: excludes PII, shows only approved non-closed items |

## Indexes

- `idx_lost_items_category`, `idx_lost_items_status`, `idx_lost_items_created`
- `idx_found_items_category`, `idx_found_items_status`, `idx_found_items_created`
- `idx_claims_item`, `idx_claims_user`
- `idx_notifications_user` (user_id, is_read)

## Storage Bucket

| Bucket | Public | Size Limit | MIME Types |
|---|---|---|---|
| item-images | Yes | 5 MB | jpeg, png, webp |

## Row Level Security Policies

All tables have RLS enabled. Policies enforce:
- Users access only their own data (except admins)
- Admins can read/update all rows
- Public-safe views are readable by all (authenticated or anonymous, depending on config)
- Claims can only be updated by admins

## Setup Instructions

1. Create a Supabase project at https://supabase.com
2. Run `supabase/schema.sql` in the SQL Editor
3. Optionally run `supabase/seed.sql` for demonstration data
4. Copy `.env.example` to `.env` and add your Supabase URL and anon key
5. Create the `item-images` storage bucket (schema.sql does this automatically)

## Seed Data

Seed data in `supabase/seed.sql` contains demonstration records with placeholder UUIDs.
Replace `user_id` references with real `auth.users` IDs after creating demo accounts in
Supabase Authentication.

Seed data is clearly marked as demonstration data and does not contain real student identities.
