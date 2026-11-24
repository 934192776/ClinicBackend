const { test, expect } = require('@playwright/test');

test('Patient can login successfully', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await page.locator('input[type="text"]').fill('patient1');
  await page.locator('input[type="password"]').fill('Clinic@2026');

  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL('http://localhost:3000/');
  await expect(page.locator('text=My Appointments')).toBeVisible();
});