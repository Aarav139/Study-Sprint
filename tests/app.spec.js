const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
  await page.goto('/');
});

test('rejects fractional study minutes and accepts a valid session', async ({ page }) => {
  await page.locator('#subjIn').fill('Mathematics');
  await page.locator('#minsIn').fill('1.5');
  await page.locator('#sessionForm button[type="submit"]').click();
  await expect(page.locator('#formErr')).toContainText('whole number');

  await page.locator('#minsIn').fill('45');
  await page.locator('#sessionForm button[type="submit"]').click();
  await expect(page.locator('#histList')).toContainText('Mathematics');
  await expect(page.locator('#histList')).toContainText('45 mins');
  await expect(page.locator('#histCount')).toHaveText('1 of 1 entries');
});

test('edits and deletes a saved study session', async ({ page }) => {
  await page.locator('#subjIn').fill('Physics');
  await page.locator('#minsIn').fill('30');
  await page.locator('#sessionForm button[type="submit"]').click();

  const entry = page.locator('#histList').filter({ hasText: 'Physics' });
  await entry.locator('[data-act="edit"]').click();
  await expect(page.locator('#formTitle')).toHaveText('Edit Study Session');
  await page.locator('#subjIn').fill('Chemistry');
  await page.locator('#sessionForm button[type="submit"]').click();
  await expect(page.locator('#histList')).toContainText('Chemistry');

  page.once('dialog', dialog => dialog.accept());
  await page.locator('#histList').locator('[data-act="del"]').click();
  await expect(page.locator('#histCount')).toHaveText('0 of 0 entries');
});

test('Pomodoro accepts a one-minute focus period and transitions to break', async ({ page }) => {
  await page.locator('#pomoMins').fill('1');
  await page.locator('#pomoMins').dispatchEvent('change');
  await expect(page.locator('#pomoDisp')).toHaveText('01:00');
  await page.locator('#pomoToggle').click();
  await expect(page.locator('#pomoToggle')).toHaveText('Pause');
  await expect(page.locator('#pomoBadge')).toHaveText('Focus 1m');
  await page.waitForTimeout(62_000);
  await expect(page.locator('#pomoBadge')).toHaveText('Break 5m');
});
