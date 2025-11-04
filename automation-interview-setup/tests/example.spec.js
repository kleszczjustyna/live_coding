import { test, expect } from '@playwright/test';

test.describe('Example E2E Test Suite', () => {
  
  test('should navigate to example website and verify title', async ({ page }) => {
    // Navigate to the website
    await page.goto('https://example.com');
    
    // Verify the page title
    await expect(page).toHaveTitle(/Example Domain/);
    
    // Verify main heading is visible
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Example Domain');
  });

  test('should interact with page elements', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Click on Get Started link
    await page.getByRole('link', { name: 'Get started' }).click();
    
    // Verify navigation to installation page
    await expect(page).toHaveURL(/.*installation/);
    
    // Verify page content
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });

  test('should handle responsive design - mobile vs desktop', async ({ page, isMobile }) => {
    await page.goto('https://playwright.dev');
    
    if (isMobile) {
      // Mobile-specific tests
      await expect(page.locator('.navbar-toggle')).toBeVisible();
    } else {
      // Desktop-specific tests
      await expect(page.locator('.navbar__items')).toBeVisible();
    }
    
    // Common tests for both platforms
    await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
  });

});