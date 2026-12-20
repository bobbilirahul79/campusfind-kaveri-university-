# CampusFind – Kaveri University Lost & Found Portal

A responsive, role-based Lost & Found recovery portal built with **React**, **Tailwind CSS**, and **Supabase** for Kaveri University students, faculty, staff, and campus administrators.

## Features Implemented
- **Homepage**: `"Lost Something? Find It Here!"` hero banner, quick search bar, `Report Lost Item` & `Report Found Item` CTAs, all 10 interactive item categories, recently reported items, How It Works workflow, and Campus Help Desk contact form.
- **Report Lost & Report Found Forms**: Separate forms with field validation, photograph upload validation (`JPG/PNG/WEBP`, max `5 MB`), live preview, and hidden private verification details.
- **Search & Filter Directory**: Search by name/keyword, filter by category (all 10 categories), lost/found type, campus location, and item status, plus sorting by recently reported items.
- **Claim Request System**: Students submit non-public identifying characteristics to claim found items; CampusFind Admins compare submitted proof side-by-side against hidden verification notes to approve or reject claims.
- **Student Dashboard**: Student profile, My Lost Reports, My Found Reports, My Claim Requests with live status, Notifications feed, and Edit/Cancel actions on eligible (`Reported` / `Under Review`) reports.
- **Admin Dashboard**: Role-gated Admin login, KPI summary cards, Activity Statistics charts, report moderation (Approve / Reject / Status updates across all 6 statuses), and claim verification controls.
- **Security & Privacy**:
  - Public listings never display student phone numbers, university IDs, contact emails, or hidden identifying details.
  - Row-Level Security (RLS) policies in `supabase/schema.sql` restrict claim approvals and status updates to admins.
- **Hybrid Backend**: Connects to Supabase Auth, PostgreSQL, and Storage when `.env` credentials are configured, and automatically runs with realistic local demo data (`localStorage` persistence) for immediate previewing.

## Getting Started

1. **Install dependencies** (requires Node.js 18+):
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Connect Supabase (optional for live cloud database & auth)**:
   - Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
   - Optionally run [`supabase/seed.sql`](./supabase/seed.sql) for initial sample records.
   - Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
