const { test, expect } = require('@playwright/test');

test('Doctor search filters results', async ({ page }) => {

  await page.goto('/');

  const search = page.locator('#searchDoctor');
  const doctorList = page.locator('#doctorList');

  await expect(search).toBeVisible();

  await search.fill('Cardiologist');

  await expect(doctorList).toBeVisible();

  await expect(doctorList).toContainText('Dr. Rahul Sharma');

  await expect(doctorList).not.toContainText('Dr. Priya Mehta');

});

test('Doctor search displays no-results feedback', async ({ page }) => {

  await page.goto('/');

  await page.locator('#searchDoctor')
    .fill('xyznonexistentdoctor123');

  await expect(
    page.locator('#doctorSearchStatus')
  ).toContainText(/no|0|not found|matching/i);

});
