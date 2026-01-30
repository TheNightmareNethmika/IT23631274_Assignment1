import { test, expect } from '@playwright/test';
import { APP_URL, typeAndGetOutput, normalizeText } from './utils';

test.describe('Negative Functional Tests (expected to FAIL conversion)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL, { waitUntil: 'domcontentloaded' });
  });

  const cases = [
    { id: "Neg_Fun_0001", name: "Joined words failure", input: "mamagedharayanavaa.", expectedIdeal: "මම ගෙදර යනවා." },
    { id: "Neg_Fun_0002", name: "Heavy spelling errors.", input: "mama gdhra yanva.", expectedIdeal: "මම ගෙදර යනවා." },
    { id: "Neg_Fun_0003", name: "Pure English input", input: "Please do the needful thing.", expectedIdeal: "කරුණාකර අවශ්‍ය දේ කරන්න." },
    { id: "Neg_Fun_0004", name: "Excessive spacing", input: "a p i   k a e e m a    k a n a v a a.", expectedIdeal: "අපි කෑම කනවා." },
    { id: "Neg_Fun_0005", name: "Incorrect handling of excessive repeated characters", input: "hariiii lassanaiii.", expectedIdeal: "හරි ලස්සනයි." },
    { id: "Neg_Fun_0006", name: "Mixed English sentence breaks conversion", input: "mata project deadline eka miss unaa because traffic was bad.", expectedIdeal: "මට project deadline එක miss උනා because traffic was bad." },
    { id: "Neg_Fun_0007", name: "Incorrect handling of double negation", input: "mata eeka karanna baee naehae.", expectedIdeal: "මට ඒක කරන්න බෑ නේ." },
    { id: "Neg_Fun_0008", name: "Sentence meaning changes due to wrong word order mapping", input: "api passe kathaa karamu nadda.", expectedIdeal: "අපි පස්සෙ කතා කරමු නේද." },
    { id: "Neg_Fun_0009", name: "Mixed formal\u2013informal structure causes grammatical errors", input: "karuNaakaralaa ehema karapan.", expectedIdeal: "කරුණාකරලා එහෙම කරන්න." },
    { id: "Neg_Fun_0010", name: "Mixed numeric with joined chars", input: "Rs.50k", expectedIdeal: "Rs.50k" },
  ];

  for (const c of cases) {
    test(`${c.id} - ${c.name}`, async ({ page }) => {
      const actual = await typeAndGetOutput(page, c.input);
      
      expect(normalizeText(actual)).not.toBe(normalizeText(c.expectedIdeal));
    });
  }
});
