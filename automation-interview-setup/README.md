# Automation Interview - Live Coding Setup

This repository contains a complete setup for automation interview live coding tests using Playwright and Node.js.

## Prerequisites

- **Node.js**: version 14.16.0 or newer
- **JavaScript**: ECMAScript 5 (ES5) or newer  
- **Playwright**: version 1.30.0 or newer

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npm run install:browsers
   ```

3. **Run example tests:**
   ```bash
   npm test
   ```

## Project Structure

```
automation-interview-setup/
├── tests/                     # Test files
│   └── example.spec.js       # Example E2E test
├── page-objects/             # Page Object Model classes
│   └── BasePage.js           # Base page object with common methods
├── utils/                    # Utility functions and helpers
│   └── test-helpers.js       # Common test utilities
├── playwright.config.js      # Playwright configuration
└── package.json             # Dependencies and scripts
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests with browser UI visible |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:ui` | Open Playwright test UI |
| `npm run test:mobile` | Run tests on mobile Chrome |
| `npm run test:desktop` | Run tests on desktop Chrome |
| `npm run report` | Open test results report |

## Configuration

The setup includes configurations for:

### Browser Support
- **Desktop**: Chrome, Firefox, Safari
- **Mobile**: Chrome (Pixel 5), Safari (iPhone 12)

### Test Features
- Cross-platform testing (Desktop & Mobile)
- Screenshots on failure
- Video recording on failure  
- Trace collection on retry
- HTML reporting

## Live Coding Test Objectives

During your live coding session, ensure tests:

1. **Execute using Node.js** - All tests run via `npm test`
2. **Pass without flakiness** - Use proper waits and stable selectors
3. **Work on both Desktop and Mobile** - Leverage responsive design testing

## Writing Your Test

1. Create your test file in the `tests/` directory
2. Use the Page Object Model pattern with classes in `page-objects/`
3. Leverage utility functions from `utils/test-helpers.js`
4. Follow the example structure in `tests/example.spec.js`

### Example Test Structure

```javascript
import { test, expect } from '@playwright/test';
import { BasePage } from '../page-objects/BasePage.js';

test.describe('Your Test Suite', () => {
  
  test('should implement E2E scenario', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Your test implementation here
    await basePage.navigate('https://your-test-url.com');
    
    // Add assertions
    await expect(page).toHaveTitle(/Expected Title/);
  });
  
});
```

## Tips for Success

### Reliable Selectors
- Use `data-testid` attributes when available
- Prefer role-based selectors: `page.getByRole('button', { name: 'Submit' })`
- Use text content: `page.getByText('Expected Text')`

### Waiting Strategies
- Use `waitFor` methods for dynamic content
- Wait for network idle: `page.waitForLoadState('networkidle')`
- Use `expect` with built-in retries

### Cross-Platform Testing
```javascript
test('responsive test', async ({ page, isMobile }) => {
  if (isMobile) {
    // Mobile-specific logic
  } else {
    // Desktop-specific logic  
  }
});
```

### Debugging
- Use `await page.pause()` to pause execution
- Add screenshots: `await page.screenshot({ path: 'debug.png' })`
- Use `console.log()` for debugging information

## Troubleshooting

### Common Issues

1. **Browser installation fails**: Run `npx playwright install`
2. **Tests are flaky**: Add proper waits and use stable selectors
3. **Mobile tests fail**: Check viewport and touch interactions

### Getting Help
- Check Playwright documentation: https://playwright.dev/
- Use built-in debugging tools: `npm run test:debug`
- Review test reports: `npm run report`

## Final Notes

This setup provides everything needed for a successful automation interview. Focus on:
- Writing clean, readable test code
- Using reliable locators and waits
- Implementing cross-platform compatibility
- Following best practices for E2E testing

Good luck with your live coding session! 🚀