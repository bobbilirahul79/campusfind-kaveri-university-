// CampusFind – E2E Tests with Playwright
// Run: npm run test:e2e
// Note: App uses HashRouter, so routes use /#/ prefix

import { test, expect } from '@playwright/test';

test.use({ baseURL: 'http://localhost:5173' });

test.describe('CampusFind Student Journey', () => {
  test('should load homepage and navigate', async ({ page }) => {
    await page.goto('/#/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/CampusFind/);
    await page.waitForTimeout(1000);
    await expect(page.getByRole('heading', { name: /Lost Something? Find It Here!/ })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: /Browse Items/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Report Lost Item/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Report Found Item/ })).toBeVisible();
  });

  test('should register a new student account', async ({ page }) => {
    await page.goto('/#/login', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Register/ }).click({ timeout: 10000 });
    await page.waitForTimeout(500);
    await page.fill('input[placeholder*="Siddharth Menon"]', 'Test Student');
    await page.fill('input[placeholder*="KU2025CSE104"]', 'KU2025TEST001');
    await page.fill('input[placeholder*="name@kaveri.edu.in"]', 'test.student@kaveri.edu.in');
    await page.fill('input[placeholder*="Department"]', 'Computer Science');
    await page.fill('input[placeholder*="Minimum 6 characters"]', 'password123');
    await page.getByRole('button', { name: /Create Student Account/ }).click();
    await expect(page.getByText(/Student Dashboard Access|My Lost Reports/)).toBeVisible({ timeout: 10000 });
  });

  test('should submit a lost item report', async ({ page }) => {
    await page.goto('/#/report-lost', { waitUntil: 'networkidle' });
    await page.fill('input[placeholder*="Samsung Galaxy"]', 'Test Lost Book');
    await page.fill('textarea[placeholder*="Describe colour"]', 'A blue hardcover textbook with notes inside.');
    await page.fill('input[type="date"]', '2026-12-14');
    await page.fill('input[placeholder*="Full Name"]', 'Test Student');
    await page.fill('input[placeholder*="KU2024CSE042"]', 'KU2025TEST001');
    await page.fill('input[placeholder*="name@kaveri.edu.in"]', 'test.student@kaveri.edu.in');
    await page.getByRole('button', { name: /Submit Lost Item Report/ }).click();
    await expect(page.getByText(/Lost Item Report Submitted!/)).toBeVisible({ timeout: 10000 });
  });

  test('should browse items and view details', async ({ page }) => {
    await page.goto('/#/browse', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Search Lost & Found Belongings/ })).toBeVisible({ timeout: 10000 });
    await page.fill('input[placeholder*="Search items by name"]', 'Test');
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: /View Details/ }).first().click({ timeout: 10000 });
    await expect(page.getByRole('heading', { name: /Test/ })).toBeVisible({ timeout: 10000 });
  });

  test('should submit a claim for a found item', async ({ page }) => {
    await page.goto('/#/browse?type=found', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: /Claim Item/ }).first().click({ timeout: 10000 });
    await page.fill('textarea[placeholder*="Engraved initials"]', 'I lost this item near the library. It has my name written inside the cover and a blue sticker on the back.');
    await page.getByRole('button', { name: /Submit Claim for Verification/ }).click();
    await expect(page.getByText(/Claim request submitted/)).toBeVisible({ timeout: 10000 });
  });

  test('should view notifications', async ({ page }) => {
    await page.goto('/#/student-dashboard', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Notifications \(\d+ unread\)/ }).first().click({ timeout: 10000 });
    await expect(page.getByText(/Activity Notifications/)).toBeVisible({ timeout: 10000 });
  });
});

test.describe('CampusFind Admin Journey', () => {
  test('should login as admin and manage claims', async ({ page }) => {
    await page.goto('/#/admin', { waitUntil: 'networkidle' });
    await page.fill('input[type="email"]', 'admin.lostfound@kaveri.edu.in');
    await page.fill('input[type="password"]', 'KaveriAdmin2026');
    await page.getByRole('button', { name: /Sign In to Admin Dashboard/ }).click();
    await expect(page.getByRole('heading', { name: /CampusFind Admin Dashboard/ })).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /Manage Claim Requests/ }).click();
    await expect(page.getByText('Pending')).toBeVisible({ timeout: 10000 });
  });

  test('should view activity logs', async ({ page }) => {
    await page.goto('/#/admin', { waitUntil: 'networkidle' });
    await page.fill('input[type="email"]', 'admin.lostfound@kaveri.edu.in');
    await page.fill('input[type="password"]', 'KaveriAdmin2026');
    await page.getByRole('button', { name: /Sign In to Admin Dashboard/ }).click();
    await page.getByRole('button', { name: /Activity Logs/ }).click();
    await expect(page.getByText(/Administrator Activity Logs/)).toBeVisible({ timeout: 10000 });
  });
});
