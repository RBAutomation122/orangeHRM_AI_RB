import { Locator, Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly invalidCredentialsAlert: Locator;
  private readonly requiredMessages: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgotPasswordLink = page.getByText('Forgot your password?', { exact: true });
    this.invalidCredentialsAlert = page.getByRole('alert').getByText('Invalid credentials');
    this.requiredMessages = page.getByText('Required', { exact: true });
  }

  /**
   * Opens the configured OrangeHRM login page.
   */
  async open(): Promise<void> {
    const appUrl = process.env.WEB_APP_URL;
    if (!appUrl) {
      throw new Error('WEB_APP_URL must be set to open the OrangeHRM login page.');
    }

    await this.page.goto(appUrl);
  }

  /**
   * Enters a username.
   * @param username - Username to enter
   */
  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  /**
   * Enters a password.
   * @param password - Password to enter
   */
  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /**
   * Clicks the Login button.
   */
  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Submits the login form with the Enter key.
   */
  async submitWithEnter(): Promise<void> {
    await this.passwordInput.press('Enter');
  }

  /**
   * Opens the password reset form.
   */
  async openForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  /**
   * Returns the username input locator.
   */
  getUsernameInput(): Locator {
    return this.usernameInput;
  }

  /**
   * Returns the password input locator.
   */
  getPasswordInput(): Locator {
    return this.passwordInput;
  }

  /**
   * Returns the invalid credentials alert locator.
   */
  getInvalidCredentialsAlert(): Locator {
    return this.invalidCredentialsAlert;
  }

  /**
   * Returns the required-field validation message locator.
   */
  getRequiredMessages(): Locator {
    return this.requiredMessages;
  }
}
