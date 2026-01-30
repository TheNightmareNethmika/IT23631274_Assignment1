# IT3040 Assignment 1 – Playwright Automation (SwiftTranslator)

This repository contains Playwright tests that automate the functional + UI scenarios from your Excel sheet.

## Prerequisites
- Node.js 18+ (Node 20+ recommended)
- Internet connection (tests open the public site)

## Setup
```bash
npm install
npm run install:browsers
```

## Run tests
```bash
npm test
```

## View the HTML report
```bash
npm run report
```

## Notes
- **Positive functional tests** assert that the Sinhala output matches the Excel “Expected output”.
- **Negative functional tests** are written so the **test PASSES when the site output does NOT match** the “ideal expected output” (because these are scenarios where the system is expected to behave incorrectly).
- **UI tests** check:
  - Clear button resets both input and output (positive UI)
  - Mixed capitalization is not normalized (negative UI)

## Files
- `tests/Pos_Fun_FromExcel.spec.ts`
- `tests/Neg_Fun_FromExcel.spec.ts`
- `tests/Pos_UI.spec.ts`
- `tests/Neg_UI.spec.ts`
- `tests/utils.ts`

## Troubleshooting (VS Code / TypeScript)
If you see errors like **"Cannot find module '@playwright/test'"** or **"page implicitly has an 'any' type"**:

1) Make sure you opened the **project root folder** (the one that contains `package.json`).
   - In your case: open the folder **`IT23631274`**, not the parent folder.

2) Install dependencies inside that folder:
```bash
npm install
```

3) Restart VS Code TypeScript server:
- `Ctrl + Shift + P` → **TypeScript: Restart TS Server**

4) If browsers are missing:
```bash
npm run install:browsers
```

This repo also includes a `tsconfig.json` so VS Code can correctly load Playwright types.
