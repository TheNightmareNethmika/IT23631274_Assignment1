import { test, expect } from '@playwright/test';
import { APP_URL } from './utils';

test('Neg_UI_0001 - No manual "Convert" button (expected UI limitation)', async ({ page }) => {
  await page.goto(APP_URL, { waitUntil: 'domcontentloaded' });

  
  const convertBtn = page.getByRole('button', { name: /convert|translate/i });
  await expect(convertBtn).toHaveCount(0);
});
