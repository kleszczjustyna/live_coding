/**
 * Common test utilities and helper functions
 */

/**
 * Wait for element to be stable (useful for animations)
 * @param {import('@playwright/test').Page} page 
 * @param {string} selector 
 */
export async function waitForStableElement(page, selector) {
  const element = page.locator(selector);
  await element.waitFor({ state: 'visible' });
  
  // Wait for any animations to complete
  await page.waitForTimeout(100);
  
  return element;
}

/**
 * Take screenshot with timestamp
 * @param {import('@playwright/test').Page} page 
 * @param {string} name 
 */
export async function takeTimestampedScreenshot(page, name) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ 
    path: `screenshots/${name}-${timestamp}.png`,
    fullPage: true 
  });
}

/**
 * Generate test data
 */
export const testData = {
  generateEmail: () => `test${Date.now()}@example.com`,
  generateUsername: () => `user${Date.now()}`,
  generatePassword: () => `Test${Date.now()}!`,
};

/**
 * Common selectors for reuse across tests
 */
export const selectors = {
  buttons: {
    submit: 'button[type="submit"], input[type="submit"]',
    cancel: 'button:has-text("Cancel")',
    close: 'button:has-text("Close"), [aria-label="Close"]'
  },
  forms: {
    loginForm: 'form:has(input[type="password"])',
    searchForm: 'form:has(input[type="search"])'
  }
};

/**
 * Wait for network to be idle
 * @param {import('@playwright/test').Page} page 
 */
export async function waitForNetworkIdle(page) {
  await page.waitForLoadState('networkidle');
}