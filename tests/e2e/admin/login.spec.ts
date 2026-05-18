// tests/e2e/admin/login.spec.ts
import { test, expect } from '@playwright/test'

test('redirects unauthenticated user from /admin to /admin/login', async ({ page }) => {
  await page.goto('/admin')
  await expect(page).toHaveURL('/admin/login')
})

test('shows error for invalid credentials', async ({ page }) => {
  await page.goto('/admin/login')
  await page.fill('#username', 'wrong')
  await page.fill('#password', 'wrong')
  await page.click('button[type=submit]')
  await expect(page.locator('p.text-red-500')).toBeVisible()
})

test('logs in successfully and shows dashboard', async ({ page }) => {
  await page.goto('/admin/login')
  await page.fill('#username', 'admin')
  await page.fill('#password', process.env.ADMIN_PASSWORD ?? 'Admin2026!')
  await page.click('button[type=submit]')
  await expect(page).toHaveURL('/admin')
  await expect(page.locator('h1')).toContainText('대시보드')
})
