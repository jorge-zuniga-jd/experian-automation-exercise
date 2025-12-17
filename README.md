# Experian Automation Exercise

This project is a Playwright automation framework using TypeScript and the Page Object Model (POM) pattern.

## Getting Started

1. Install dependencies and Playwright browsers:
   ```sh
   npm install
   npx playwright install
   ```
2. Run tests (headless):
   ```sh
   npm run test

## Project Structure

- `pages/` - Page Object Model classes (one class per page/component)
- `tests/` - Test files (import and use page objects)

## Useful Commands
- `npm run test` - Run all tests (headless)
- `npm run test:headed` - Run all tests with browser UI
- `npm run codegen` - Open Playwright code generator

## Page Object Model (POM) Usage

- Create a new page object in `pages/` by extending `BasePage`.
- Use Playwright's `Locator` API for robust selectors.
- Example usage in a test:
   ```typescript
   import { test } from '@playwright/test';
   import { HomePage } from '../pages/HomePage';

   test('example', async ({ page }) => {
      const home = new HomePage(page);
      await home.goto();
      // ...
   });
   ```

## Test Reports

After running tests, you can generate and view an interactive HTML report:

```sh
npm run report
```

This will open the Playwright HTML report in your browser, showing detailed results for each test.
   
## Troubleshooting

- If you see import/export errors, ensure your `package.json` includes:
   ```json
   "type": "module"
   ```
- If browsers are missing, run:
   ```sh
   npx playwright install
   ```

## Learn More
- [Playwright Docs](https://playwright.dev/docs/intro)
