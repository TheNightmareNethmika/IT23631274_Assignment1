import { test, expect } from '@playwright/test';
import { APP_URL, INPUT_PLACEHOLDER, getOutput, normalizeText } from './utils';

test('Pos_UI_0001 - Clear button resets input and output', async ({ page }) => {
  await page.goto(APP_URL, { waitUntil: 'domcontentloaded' });

  const input = page.getByPlaceholder(INPUT_PLACEHOLDER);
  await input.fill('mama yanavaa.');

  const output = await getOutput(page);

  
  await expect
    .poll(async () => normalizeText(await output.innerText().catch(async () => (await output.textContent()) ?? '')))
    .not.toBe('');

  
  const clearBtn = page.locator('button[title="Clear"], button[aria-label="Clear"], button:has-text("Clear")').first();
  await clearBtn.click();

  await expect(input).toHaveValue('');

  
  await expect
    .poll(async () => normalizeText(await output.innerText().catch(async () => (await output.textContent()) ?? '')))
    .toBe('');
});
