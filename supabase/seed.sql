-- ============================================================================
-- CampusFind – Kaveri University Sample Seed Data (for Supabase SQL Editor)
-- Note: Replace UUIDs with real auth.users IDs after creating demo accounts
-- in Supabase Authentication -> Users if seeding into a live Supabase project.
-- ============================================================================

-- Sample Lost Items (user_id nullable for initial campus desk seed records)
INSERT INTO public.lost_items (
  item_name, category, description, private_identifying_details,
  lost_date, lost_location, reporter_name, reporter_university_id,
  contact_email, status, is_approved
) VALUES
(
  'Samsung Galaxy S23 Ultra (Phantom Black)',
  'Mobile phones',
  'Black matte phone inside a translucent navy shockproof case. Last seen near the second-floor quiet reading desks.',
  'Lockscreen shows Kaveri Robotics Club emblem; subtle scratch near bottom USB-C port; IMEI ending 4812.',
  CURRENT_DATE - INTERVAL '1 day',
  'Central Library – 2nd Floor',
  'Ananya Sharma',
  'KU2024CSE042',
  'ananya.sharma@kaveri.edu.in',
  'Reported',
  TRUE
),
(
  'Wildcraft Navy Blue Laptop Backpack',
  'Bags',
  'Medium-sized navy backpack with reflective front strip. Contains Engineering Mathematics textbook and charger pouch.',
  'Purple woven keychain on side zip; name initials A.V. written inside the laptop sleeve.',
  CURRENT_DATE - INTERVAL '2 days',
  'Academic Block B – Room 204',
  'Rohan Verma',
  'KU2023ECE118',
  'rohan.verma@kaveri.edu.in',
  'Under Review',
  TRUE
),
(
  'Kaveri University Student ID Card & Lanyard',
  'ID cards',
  'University smart ID card attached to a purple Kaveri University lanyard. Lost between the cafeteria and shuttle stop.',
  'Card holder has a small holographic sticker on the back; library barcode ends in 903.',
  CURRENT_DATE - INTERVAL '3 days',
  'Main Student Cafeteria',
  'Priya Nair',
  'KU2025BBA077',
  'priya.nair@kaveri.edu.in',
  'Matched',
  TRUE
),
(
  'Sony WF-1000XM4 Wireless Earbuds Case',
  'Earphones',
  'Matte charcoal charging case with both earbuds inside. Dropped after evening basketball practice.',
  'Tiny silver paint speck on hinge; Bluetooth device name is "Kiran-XM4".',
  CURRENT_DATE - INTERVAL '4 days',
  'Sports Complex – Indoor Court',
  'Kiran Patel',
  'KU2024MEC019',
  'kiran.patel@kaveri.edu.in',
  'Reported',
  TRUE
);

-- Sample Found Items
INSERT INTO public.found_items (
  item_name, category, description, private_verification_notes,
  found_date, found_location, custody_location,
  reporter_name, contact_email, status, is_approved
) VALUES
(
  'Apple AirPods Pro (2nd Gen) Charging Case',
  'Earphones',
  'White wireless charging case found on a bench outside the Engineering Lab Complex around 3:15 PM.',
  'Inside lid engraving reads "S.M. 2025"; silicone tips are size Small; paired name starts with S.',
  CURRENT_DATE - INTERVAL '1 day',
  'Engineering Lab Complex',
  'Campus Security Desk – Gate 1',
  'Prof. Meenakshi Iyer',
  'meenakshi.iyer@kaveri.edu.in',
  'Reported',
  TRUE
),
(
  'Brown Leather Bifold Wallet',
  'Wallets',
  'Classic brown leather wallet found near the Main Auditorium steps after the morning seminar.',
  'Contains a Metro smart card, Rs. 340 cash, and a passport-size photo inside the inner flap.',
  CURRENT_DATE - INTERVAL '2 days',
  'Main Auditorium',
  'Student Affairs & Lost-Found Office',
  'Vikram Reddy',
  'vikram.reddy@kaveri.edu.in',
  'Claim Pending',
  TRUE
),
(
  'Milton Thermosteel Violet Water Bottle (1L)',
  'Water bottles',
  'Matte purple insulated steel bottle left near the Seminar Hall podium.',
  'Has a small dent on the bottom rim and a white Kaveri Hackathon sticker near the cap.',
  CURRENT_DATE - INTERVAL '3 days',
  'Academic Block A – Seminar Hall',
  'Academic Block A Reception',
  'Sneha Kulkarni',
  'sneha.kulkarni@kaveri.edu.in',
  'Reported',
  TRUE
),
(
  'Casio Edifice Silver Analog Watch',
  'Watches',
  'Stainless steel chronograph wristwatch found near the Central Library washroom sink.',
  'Clasp is slightly loose; engraving on case back shows a 4-digit graduation year 2024.',
  CURRENT_DATE - INTERVAL '5 days',
  'Central Library – Ground Floor',
  'Campus Security Desk – Gate 1',
  'Arjun Deshmukh',
  'arjun.deshmukh@kaveri.edu.in',
  'Returned',
  TRUE
),
(
  'Bunch of 3 Brass Keys with Blue Tag',
  'Keys',
  'Keyring containing two hostel locker keys and one padlock key with a plastic tag.',
  'Blue tag has faded room number "H3-214" written in black marker.',
  CURRENT_DATE - INTERVAL '2 days',
  'Campus Shuttle Bay',
  'Hostel Warden Office',
  'Campus Security Patrol',
  'security@kaveri.edu.in',
  'Reported',
  TRUE
);
