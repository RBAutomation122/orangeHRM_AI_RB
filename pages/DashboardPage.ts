import { Locator, Page } from '@playwright/test';

export class DashboardPage {
  private readonly page: Page;
  private readonly dashboardHeading: Locator;
  private readonly usernameDisplay: Locator;
  private readonly logoutMenuItem: Locator;

  constructor(page: Page) {
    this.page = page;

    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.usernameDisplay = page.locator('.oxd-userdropdown-name');
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
  }

  /**
   * Opens the dashboard URL directly to verify protected-page access.
   */
  async openDashboard(): Promise<void> {
    const appUrl = process.env.WEB_APP_URL;
    if (!appUrl) {
      throw new Error('WEB_APP_URL must be set to open the OrangeHRM dashboard.');
    }

    await this.page.goto(new URL('../dashboard/index', appUrl).toString());
  }

  /**
   * Opens the profile menu and logs out.
   */
  async logout(): Promise<void> {
    await this.usernameDisplay.click();
    await this.logoutMenuItem.click();
  }

  /**
   * Returns the dashboard heading locator.
   */
  getDashboardHeading(): Locator {
    return this.dashboardHeading;
  }

  /**
   * Returns the logged-in username locator.
   */
  getUsernameDisplay(): Locator {
    return this.usernameDisplay;
  }
}
