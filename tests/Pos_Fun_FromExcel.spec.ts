import { test, expect } from '@playwright/test';
import { APP_URL, typeAndGetOutput, normalizeText } from './utils';

test.describe('Positive Functional Tests (from Excel)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL, { waitUntil: 'domcontentloaded' });
  });

  const cases = [
    { id: "Pos_Fun_0001", name: "Convert a simple daily sentence.", input: "mama gedhara yanavaa.", expected: "මම ගෙදර යනවා." },
    { id: "Pos_Fun_0002", name: "Convert compound sentence with connector.", input: "api kaeema kanna yanavaa saha passe chithrapatayak balanavaa.", expected: "අපි කෑම කන්න යනවා සහ පස්සෙ චිත්‍රපටයක් බලනවා." },
    { id: "Pos_Fun_0003", name: "Convert complex conditional sentence", input: "oyaa enavaanam mama balan innavaa.", expected: "ඔයා එනවානම් මම බලන් ඉන්නවා." },
    { id: "Pos_Fun_0004", name: "Convert interrogative greeting", input: "oyaata kohomadha?", expected: "ඔයාට කොහොමද?" },
    { id: "Pos_Fun_0005", name: "Convert imperative command.", input: "issarahata yanna.", expected: "ඉස්සරහට යන්න." },
    { id: "Pos_Fun_0006", name: "Convert negative sentence.", input: "mama ehema karannee naehae.", expected: "මම එහෙම කරන්නේ නැහැ." },
    { id: "Pos_Fun_0007", name: "Convert polite request.", input: "karuNaakaralaa mata podi udhavvak karanna puLuvandha?", expected: "කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?" },
    { id: "Pos_Fun_0008", name: "Convert informal slang.", input: "ela machan!", expected: "එල මචන්!" },
    { id: "Pos_Fun_0009", name: "Convert repeated emphasis.", input: "hari hari", expected: "හරි හරි" },
    { id: "Pos_Fun_0010", name: "Convert past tense.", input: "mama iiyee gedhara giyaa.", expected: "මම ඊයේ ගෙදර ගියා." },
    { id: "Pos_Fun_0011", name: "Convert present tense.", input: "mama dhaen vaeda karanavaa.", expected: "මම දැන් වැඩ කරනවා." },
    { id: "Pos_Fun_0012", name: "Convert future tense.", input: "mama heta enavaa.", expected: "මම හෙට එනවා." },
    { id: "Pos_Fun_0013", name: "Convert plural pronoun.", input: "api yamu.", expected: "අපි යමු." },
    { id: "Pos_Fun_0014", name: "Convert mixed english technical term", input: "Zoom meeting ekak thiyennee.", expected: "Zoom meeting එකක් තියෙන්නේ." },
    { id: "Pos_Fun_0015", name: "Convert place name.", input: "api trip eka Kandy valata yamudha ?", expected: "අපි trip එක Kandy වලට යමුද  ?" },
    { id: "Pos_Fun_0016", name: "Convert punctuation", input: "oyaa enne?", expected: "ඔයා එන්නේ?" },
    { id: "Pos_Fun_0017", name: "Convert currency value", input: "Rs. 5343", expected: "Rs. 5343" },
    { id: "Pos_Fun_0018", name: "Convert time format", input: "7.30 AM", expected: "7.30 AM" },
    { id: "Pos_Fun_0019", name: "Convert short greeting", input: "aayuboovan!", expected: "ආයුබෝවන්!" },
    { id: "Pos_Fun_0020", name: "Convert informal daily expression", input: "mata baya hithenavaa.", expected: "මට බය හිතෙනවා." },
    { id: "Pos_Fun_0021", name: "Convert line-break input", input: `mama gedhara yanavaa.
oyaa enavadha?`, expected: `මම ගෙදර යනවා.
ඔයා එනවද?` },
    { id: "Pos_Fun_0022", name: "Convert long paragraph", input: `dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva
aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka
saDHahan kaLeeya.`, expected: `දිට්වා සුළි කුණාටුව සමඟ ඇති වූ ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග සංවර්ධන අධිකාරිය සතු මාර්ග කොටස් 430ක් විනාශයට පත්ව
ඇති අතර, එහි සමස්ත දිග ප්‍රමාණය කිලෝමීටර් 300ක් පමණ වන බව ප්‍රවාහන,මහාමාර්ග සහ නාගරික සංවර්ධන අමාත්‍ය බිමල් රත්නායක
සඳහන් කළේය.` },
    { id: "Pos_Fun_0023", name: "Convert polite imperative request", input: "eeka dhenna.", expected: "ඒක දෙන්න." },
    { id: "Pos_Fun_0024", name: "Convert Unit \u2013 weight", input: "5 kg", expected: "5 kg" },
    { id: "Pos_Fun_0025", name: "Convert english abbreviation (short form)", input: "ATM", expected: "ATM" },
  ];

  for (const c of cases) {
    test(`${c.id} - ${c.name}`, async ({ page }) => {
      const actual = await typeAndGetOutput(page, c.input);
      expect(normalizeText(actual)).toBe(normalizeText(c.expected));
    });
  }
});
