# CampusFind – User Guide

CampusFind – Kaveri University Lost & Found Portal

Tagline: Lost Something? Find It Here!

## Getting Started

### Demo Mode (No Credentials Required)

CampusFind works immediately in demo mode using localStorage. No Supabase credentials are
needed to explore the portal.

1. Open the application
2. Click "Demo Student" or "Demo Admin" for quick access
3. Browse items, submit reports, and test the full workflow

### Live Mode (With Supabase)

1. Create a Supabase project at https://supabase.com
2. Run `supabase/schema.sql` in the SQL Editor
3. Optionally run `supabase/seed.sql`
4. Copy `.env.example` to `.env` and add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
5. Create student and admin accounts via the registration page or Supabase Authentication

## For Students

### Registration

1. Click "Register" on the homepage or navigate to `/login`
2. Enter your full name, Kaveri University ID, university email, department, and password
3. Your account is created as a "student" role (you cannot set yourself as admin)

### Login

1. Navigate to `/login`
2. Enter your university email and password
3. You will be redirected to the Student Dashboard

### Forgot Password

1. Click "Forgot your password? Reset it here" on the login page
2. Enter your university email
3. Check your inbox for a reset link (or see demo message in demo mode)

### Reporting a Lost Item

1. Navigate to "Report a Lost Item" or `/report-lost`
2. Fill in: item name, category, description, lost date, lost location, photograph
3. Add hidden identifying details (for ownership proof only – not shown publicly)
4. Enter your name, university ID, and contact email (kept private)
5. Submit – you receive a reference number (e.g., KU-LF-LOST-20261214-A1B2)

### Reporting a Found Item

1. Navigate to "Report a Found Item" or `/report-found`
2. Fill in: item name, category, description, found date, found location, photograph
3. Specify where the item is stored (custody desk)
4. Enter your name and contact email
5. Submit – you receive a reference number

### Browsing and Searching

1. Navigate to "Browse Items" or `/browse`
2. Search by item name or keyword (debounced for performance)
3. Filter by type (lost/found), category, location, and status
4. Sort by recently reported, event date, or oldest first
5. Results are paginated (12 items per page)

### Submitting a Claim

1. Open an item's details from the browse page
2. Click "Submit Claim Request"
3. Describe identifying characteristics only you would know (lockscreen, engravings, contents)
4. Add optional proof note
5. Submit – the claim goes to admin for verification

### Tracking Claims

1. Open the Student Dashboard
2. Click the "My Claim Requests" tab
3. View claim status: Pending, Approved, or Rejected
4. Read admin review notes

### Editing Your Profile

1. Open the Student Dashboard
2. Click "Edit Profile" in the profile banner
3. Update your full name and department
4. Email and University ID cannot be changed (identity fields)

## For Administrators

### Admin Login

1. Navigate to `/admin`
2. Enter admin email and password
3. Or click "One-Click Demo Admin Sign In"

### Managing Claims

1. Open the Admin Dashboard → "Manage Claim Requests" tab
2. Review claimant's submitted proof vs hidden item verification clues
3. Click "Approve & Mark Returned" or "Reject Claim"
4. Add optional admin review notes

### Managing Reports

1. Open the Admin Dashboard → "Manage All Reports" tab
2. Search and filter reports by type, status, and keyword
3. Update item status (Reported, Under Review, Matched, Claim Pending, Returned, Closed)
4. Approve or reject reports
5. All actions are logged in Activity Logs

### Activity Logs

1. Open the Admin Dashboard → "Activity Logs" tab
2. View all administrator actions with timestamps, admin name, and details

### Announcements

1. Open the Admin Dashboard → "Announcements" tab
2. Send announcements to all students (requires notification provider configuration)

## Privacy

- Your email, university ID, and phone number are never shown publicly
- Private verification details (engravings, lockscreen, contents) are visible only to you
  and administrators
- Public listings show only: item name, category, description, location, date, status, image
- Reference numbers are public and safe to share

## Support

Contact the Kaveri University Lost & Found Custody Desk:
- Office: Office of Student Affairs & Gate 1 Security Desk
- Phone: +91 (080) 2845-9000 (Ext. 214)
- Email: lostfound@kaveri.edu.in
- Hours: Mon – Sat, 8:30 AM to 6:30 PM
