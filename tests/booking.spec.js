const { test, expect } = require('@playwright/test');

test('Home page loads', async ({ page }) => {

  await page.goto('/');

  await expect(page.locator('body')).toBeVisible();

});

test('Doctor search is available', async ({ page }) => {

  await page.goto('/');

  const searchBox = page.locator('#searchDoctor');

  await expect(searchBox).toBeVisible();

});

test('Doctor search accepts input', async ({ page }) => {

  await page.goto('/');

  const searchBox = page.locator('#searchDoctor');

  await searchBox.fill('cardiology');

  await expect(searchBox).toHaveValue('cardiology');

});

test('Doctor directory is available', async ({ page }) => {

  await page.goto('/');

  await expect(page.locator('#doctorList')).toBeVisible();

});
