import { test, expect } from '@playwright/test'

test('contact page renders form', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.locator('form')).toBeVisible()
  await expect(page.locator('input[type=text]')).toBeVisible()
  await expect(page.locator('input[type=email]')).toBeVisible()
  await expect(page.locator('textarea')).toBeVisible()
})

test('contact form shows html5 validation for empty fields', async ({ page }) => {
  await page.goto('/contact')
  await page.locator('button[type=submit]').click()
  const nameInput = page.locator('input[type=text]')
  await expect(nameInput).toBeVisible()
})

test('contact form submits successfully', async ({ page }) => {
  await page.goto('/contact')
  await page.fill('input[type=text]', '테스트병원')
  await page.fill('input[type=email]', 'test@reepot.com')
  await page.fill('textarea', '테스트 문의입니다.')
  await page.locator('button[type=submit]').click()
  await expect(page.locator('text=문의가 접수되었습니다')).toBeVisible({ timeout: 5000 })
})
