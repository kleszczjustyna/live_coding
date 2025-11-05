# Playwright Cheatsheet for Live Coding

## Basic Test Structure
```javascript
import { test, expect } from '@playwright/test';

test.describe('Test Suite', () => {
  test('should do something', async ({ page }) => {
    // Test code here
  });
});
```

## Navigation
```javascript
await page.goto('https://example.com');
await page.goBack();
await page.reload();
```

## Locators (Most Common)
```javascript
// By text content
page.getByText('Click me')
page.getByRole('button', { name: 'Submit' })
page.getByLabel('Username')
page.getByPlaceholder('Enter email')

// By selectors
page.locator('css-selector')
page.locator('#id')
page.locator('.class')
page.locator('[data-testid="element"]')

// First/Last
page.locator('button').first()
page.locator('button').last()
page.locator('button').nth(0)
```

## Actions
```javascript
// Click
await page.click('button')
await page.getByRole('button').click()

// Fill inputs
await page.fill('input', 'text')
await page.getByLabel('Email').fill('user@example.com')

// Select dropdown
await page.selectOption('select', 'option-value')

// Hover
await page.hover('element')

// Upload file
await page.setInputFiles('input[type="file"]', 'path/to/file')
```

## Assertions
```javascript
// Page assertions
await expect(page).toHaveTitle('Expected Title')
await expect(page).toHaveURL(/expected-url/)

// Element assertions
await expect(page.locator('h1')).toBeVisible()
await expect(page.locator('h1')).toContainText('Hello')
await expect(page.locator('input')).toHaveValue('expected')
await expect(page.locator('button')).toBeEnabled()
await expect(page.locator('element')).toHaveClass('active')
```

## Waits
```javascript
// Wait for element
await page.waitForSelector('selector')
await page.locator('selector').waitFor()

// Wait for page load
await page.waitForLoadState('networkidle')
await page.waitForLoadState('domcontentloaded')

// Wait for timeout
await page.waitForTimeout(1000)
```

## Mobile/Desktop Detection
```javascript
test('responsive test', async ({ page, isMobile }) => {
  if (isMobile) {
    // Mobile specific code
  } else {
    // Desktop specific code
  }
});
```

## Screenshots & Debug
```javascript
await page.screenshot({ path: 'screenshot.png' });
await page.pause(); // For debugging
```

## Common Patterns

### Form Interaction
```javascript
await page.fill('[name="username"]', 'testuser');
await page.fill('[name="password"]', 'password123');
await page.click('button[type="submit"]');
await expect(page).toHaveURL(/dashboard/);
```

### Wait for Navigation
```javascript
await Promise.all([
  page.waitForNavigation(),
  page.click('link')
]);
```

### Handle Multiple Elements
```javascript
const buttons = page.locator('button');
const count = await buttons.count();
for (let i = 0; i < count; i++) {
  await buttons.nth(i).click();
}
```