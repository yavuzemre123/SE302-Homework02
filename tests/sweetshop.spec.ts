import { test, expect } from '@playwright/test';

test.describe('Sweet Shop - Navigation Tests', () => {

  test('Homepage opens successfully', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');

    await expect(page).toHaveTitle(/Sweet Shop/i);
  });

});

test('User can sign up with valid credentials', async ({ page }) => {
  await page.goto('https://sweetshop.netlify.app/login');

  await page.fill('input[type="email"]', 'testuser123@example.com');
  await page.fill('input[type="password"]', 'Password123');

  await page.click('button[type="submit"]');

  await expect(page.getByRole('heading', { name: /your account/i })).toBeVisible();
  await expect(page.getByText(/welcome back/i)).toBeVisible();
});

test('Login should fail with invalid password (Negative)', async ({ page }) => {
  await page.goto('https://sweetshop.netlify.app/login');

  await page.fill('input[type="email"]', 'test@user.com');
  await page.fill('input[type="password"]', 'wrongpassword');

  await page.click('button[type="submit"]');

  // Negatif senaryo: account sayfasına gitmemeli
  await expect(page.getByRole('heading', { name: /your account/i })).not.toBeVisible();
});
