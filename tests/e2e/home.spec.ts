import { test, expect } from '@playwright/test'

test('home page renders hero section', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('section').first()).toBeVisible()
})

test('navigation links are visible', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('header')).toBeVisible()
  await expect(page.locator('header a[href="/about"]')).toBeVisible()
  await expect(page.locator('header a[href="/contact"]')).toBeVisible()
})

test('about page navigation works', async ({ page }) => {
  await page.goto('/')
  await page.locator('header a[href="/about"]').click()
  await expect(page).toHaveURL('/about')
  await expect(page.locator('h1')).toBeVisible()
})

test('footer is visible', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('footer')).toBeVisible()
})

test('popup modal shows when active popup exists', async ({ page }) => {
  await page.goto('/')
  const popup = page.locator('[data-testid="popup-modal"]')
  const count = await popup.count()
  if (count > 0) {
    await expect(popup).toBeVisible()
  }
})
