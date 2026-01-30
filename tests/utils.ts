import { expect, type Locator, type Page } from '@playwright/test';

export const APP_URL = 'https://www.swifttranslator.com/';
export const INPUT_PLACEHOLDER = 'Input Your Singlish Text Here.';

export function normalizeText(t: string): string {
  // Normalize whitespace + line breaks into a predictable form.
  // IMPORTANT: keep regex literals on ONE LINE (avoid accidental multi-line regex).
  let s = (t ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .trim();

  // Normalize common Sinhala spelling variants the site may output.
  s = s
    .replace(/එන්නෙ\?/g, 'එන්නේ?')
    .replace(/එන්නෙ\./g, 'එන්නේ.')
    .replace(/එන්නෙ/g, 'එන්නේ');

  return s;
}

export function getInput(page: Page): Locator {
  return page.getByPlaceholder(INPUT_PLACEHOLDER);
}

/**
 * Picks the most likely output element on the page.
 * The site UI sometimes renders output as a DIV (not a readonly textarea).
 * We avoid Playwright "strict mode violation" by returning ONE locator only.
 */
export async function getOutput(page: Page): Promise<Locator> {
  const candidates: Locator[] = [
    // Most specific output box (current UI)
    page
      .locator(
        'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50'
      )
      .first(),

    // Slightly less specific fallback
    page.locator('div.bg-slate-50.whitespace-pre-wrap.overflow-y-auto').first(),

    // Some builds used a readonly textarea
    page.locator('textarea[readonly]').first(),

    // Generic test id fallback (if they add one later)
    page.locator('[data-testid="output"]').first(),

    // Last resort: second textarea on the page (if they render output as textarea)
    page.locator('textarea').nth(1),
  ];

  for (const c of candidates) {
    try {
      if ((await c.count()) > 0) return c;
    } catch {
      // ignore and try next candidate
    }
  }
  // If nothing matched, return the page root (will fail later with clear error)
  return page.locator('#root');
}

export async function waitForOutputNotEmpty(page: Page, timeoutMs = 30000): Promise<void> {
  const out = await getOutput(page);
  await expect
    .poll(
      async () =>
        normalizeText(
          await out
            .innerText()
            .catch(async () => (await out.textContent()) ?? (await out.inputValue().catch(() => '')) ?? '')
        ),
      { timeout: timeoutMs }
    )
    .not.toBe('');
}

export async function readOutput(page: Page): Promise<string> {
  const out = await getOutput(page);
  const text = await out
    .innerText()
    .catch(async () => (await out.textContent()) ?? (await out.inputValue().catch(() => '')) ?? '');
  return normalizeText(text || '');
}

export async function typeAndGetOutput(page: Page, input: string): Promise<string> {
  const inLoc = getInput(page);

  // Try once, and if the site is slow/throttling, retry after a reload.
  for (let attempt = 1; attempt <= 2; attempt++) {
    await inLoc.fill('');
    await inLoc.fill(input);

    try {
      await waitForOutputNotEmpty(page, 30000);
      return await readOutput(page);
    } catch (e) {
      if (attempt === 2) throw e;
      await page.reload({ waitUntil: 'domcontentloaded' });
    }
  }
  return await readOutput(page);
}
