-- ============================================================================
-- CampusFind – Kaveri University Lost & Found Portal
-- Supabase PostgreSQL Schema, Views, Triggers, Storage & Row-Level Security
-- ============================================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Custom Enums
DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('student', 'admin');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE public.item_status AS ENUM (
    'Reported',
    'Under Review',
    'Matched',
    'Claim Pending',
    'Returned',
    'Closed'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE public.claim_status AS ENUM ('Pending', 'Approved', 'Rejected');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE public.notification_type AS ENUM (
    'report_confirmation',
    'claim_update',
    'admin_approval',
    'recovery_confirmation',
    'system'
  );
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- ============================================================================
-- 1. USERS TABLE (profiles mapped to Supabase auth.users)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  university_id TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  department TEXT DEFAULT 'Computer Science & Engineering',
  phone TEXT,
  role public.user_role NOT NULL DEFAULT 'student',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. LOST ITEMS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.lost_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reference_number TEXT NOT NULL UNIQUE,
  item_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'Mobile phones',
    'Bags',
    'Books and notebooks',
    'ID cards',
    'Keys',
    'Wallets',
    'Watches',
    'Earphones',
    'Water bottles',
    'Other belongings'
  )),
  description TEXT NOT NULL,
  private_identifying_details TEXT, -- Hidden from public views; visible only to owner & admin
  lost_date DATE NOT NULL,
  lost_location TEXT NOT NULL,
  image_url TEXT,
  reporter_name TEXT NOT NULL,        -- Hidden from public views
  reporter_university_id TEXT NOT NULL, -- Hidden from public views
  contact_email TEXT NOT NULL,      -- Hidden from public views
  status public.item_status NOT NULL DEFAULT 'Reported',
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. FOUND ITEMS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.found_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reference_number TEXT NOT NULL UNIQUE,
  item_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'Mobile phones',
    'Bags',
    'Books and notebooks',
    'ID cards',
    'Keys',
    'Wallets',
    'Watches',
    'Earphones',
    'Water bottles',
    'Other belongings'
  )),
  description TEXT NOT NULL,
  private_verification_notes TEXT, -- Hidden from public views; used by admin to verify claims
  found_date DATE NOT NULL,
  found_location TEXT NOT NULL,
  custody_location TEXT DEFAULT 'Campus Security & Lost-Found Desk (Admin Block)',
  image_url TEXT,
  reporter_name TEXT NOT NULL,     -- Hidden from public views
  contact_email TEXT NOT NULL,     -- Hidden from public views
  status public.item_status NOT NULL DEFAULT 'Reported',
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 4. CLAIM REQUESTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.claim_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  found_item_id UUID NOT NULL REFERENCES public.found_items(id) ON DELETE CASCADE,
  claimant_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  claimant_name TEXT NOT NULL,
  claimant_university_id TEXT NOT NULL,
  claimant_email TEXT NOT NULL,
  identifying_details TEXT NOT NULL, -- Non-public ownership proof submitted by student
  proof_note TEXT,
  status public.claim_status NOT NULL DEFAULT 'Pending',
  admin_review_notes TEXT,
  reviewed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 5. NOTIFICATIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type public.notification_type NOT NULL DEFAULT 'system',
  related_item_id UUID,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast search & filtering
CREATE INDEX IF NOT EXISTS idx_lost_items_category ON public.lost_items(category);
CREATE INDEX IF NOT EXISTS idx_lost_items_status ON public.lost_items(status);
CREATE INDEX IF NOT EXISTS idx_lost_items_created ON public.lost_items(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_found_items_category ON public.found_items(category);
CREATE INDEX IF NOT EXISTS idx_found_items_status ON public.found_items(status);
CREATE INDEX IF NOT EXISTS idx_found_items_created ON public.found_items(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_claims_item ON public.claim_requests(found_item_id);
CREATE INDEX IF NOT EXISTS idx_claims_user ON public.claim_requests(claimant_user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON public.notifications(user_id, is_read);

-- ============================================================================
-- PUBLIC-SAFE VIEWS (Strip PII: emails, phone numbers, university IDs, hidden clues)
-- ============================================================================
CREATE OR REPLACE VIEW public.public_lost_items AS
SELECT
  id,
  item_name,
  category,
  description,
  lost_date,
  lost_location,
  image_url,
  status,
  created_at
FROM public.lost_items
WHERE is_approved = TRUE AND status <> 'Closed';

CREATE OR REPLACE VIEW public.public_found_items AS
SELECT
  id,
  item_name,
  category,
  description,
  found_date,
  found_location,
  custody_location,
  image_url,
  status,
  created_at
FROM public.found_items
WHERE is_approved = TRUE AND status <> 'Closed';

-- ============================================================================
-- HELPER FUNCTION: Check Admin Role
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lost_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.found_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.claim_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- USERS Policies
CREATE POLICY "Users can read own profile or admin reads all"
  ON public.users FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can insert own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own non-role profile or admin updates any"
  ON public.users FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    public.is_admin() OR (auth.uid() = id AND role = 'student')
  );

-- LOST ITEMS Policies
CREATE POLICY "Owners and admins read full lost item rows"
  ON public.lost_items FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Authenticated users can report lost items"
  ON public.lost_items FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL AND auth.uid() = user_id);

CREATE POLICY "Owners can edit eligible lost reports or admins update any"
  ON public.lost_items FOR UPDATE
  USING (
    public.is_admin() OR
    (auth.uid() = user_id AND status IN ('Reported', 'Under Review'))
  );

CREATE POLICY "Owners can delete eligible lost reports or admins delete any"
  ON public.lost_items FOR DELETE
  USING (
    public.is_admin() OR
    (auth.uid() = user_id AND status IN ('Reported', 'Under Review'))
  );

-- FOUND ITEMS Policies
CREATE POLICY "Owners and admins read full found item rows"
  ON public.found_items FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Authenticated users can report found items"
  ON public.found_items FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL AND auth.uid() = user_id);

CREATE POLICY "Owners can edit eligible found reports or admins update any"
  ON public.found_items FOR UPDATE
  USING (
    public.is_admin() OR
    (auth.uid() = user_id AND status IN ('Reported', 'Under Review'))
  );

-- CLAIM REQUESTS Policies (Only admins can approve/reject claims)
CREATE POLICY "Claimants read own claims and admins read all"
  ON public.claim_requests FOR SELECT
  USING (auth.uid() = claimant_user_id OR public.is_admin());

CREATE POLICY "Students can submit claim requests"
  ON public.claim_requests FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL AND auth.uid() = claimant_user_id);

CREATE POLICY "Only admins can update/review claim requests"
  ON public.claim_requests FOR UPDATE
  USING (public.is_admin());

-- NOTIFICATIONS Policies
CREATE POLICY "Users read own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users update read state on own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Admins or system insert notifications"
  ON public.notifications FOR INSERT
  WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- ============================================================================
-- STORAGE BUCKET FOR ITEM PHOTOGRAPHS
-- ============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'item-images',
  'item-images',
  TRUE,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view item images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'item-images');

CREATE POLICY "Authenticated users can upload item images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'item-images' AND auth.role() = 'authenticated');
