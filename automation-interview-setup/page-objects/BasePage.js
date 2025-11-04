/**
 * Base Page Object class with common functionality
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url);
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async getTitle() {
    return await this.page.title();
  }

  async takeScreenshot(name = 'screenshot') {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    return await this.page.screenshot({ 
      path: `screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for element and return it
   * @param {string} selector 
   * @param {object} options 
   */
  async waitForElement(selector, options = {}) {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', ...options });
    return element;
  }

  /**
   * Click element with wait
   * @param {string} selector 
   */
  async clickElement(selector) {
    const element = await this.waitForElement(selector);
    await element.click();
  }

  /**
   * Fill input field
   * @param {string} selector 
   * @param {string} text 
   */
  async fillInput(selector, text) {
    const element = await this.waitForElement(selector);
    await element.clear();
    await element.fill(text);
  }

  /**
   * Check if element is visible
   * @param {string} selector 
   */
  async isElementVisible(selector) {
    try {
      const element = this.page.locator(selector);
      await element.waitFor({ state: 'visible', timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }
}