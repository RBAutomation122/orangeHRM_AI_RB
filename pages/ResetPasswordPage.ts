import { Locator, Page } from '@playwright/test';

export class ResetPasswordPage {
  private readonly heading: Locator;
  private readonly usernameInput: Locator;
  private readonly cancelButton: Locator;
  private readonly resetPasswordButton: Locator;
  private readonly resetPasswordSuccessMessage: Locator;
  private readonly requiredMessages: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Reset Password' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
    this.resetPasswordSuccessMessage = page.getByText('Reset Password link sent successfully', { exact: true });
    this.requiredMessages = page.getByText('Required', { exact: true });
  }

  /**
   * Enters a username for the reset request.
   * @param username - Username to enter
   */
  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  /**
   * Submits the password reset request.
   */
  async submit(): Promise<void> {
    await this.resetPasswordButton.click();
  }

  /**
   * Cancels the password reset flow.
   */
  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Returns the reset page heading locator.
   */
  getHeading(): Locator {
    return this.heading;
  }

  /**
   * Returns the username input locator.
   */
  getUsernameInput(): Locator {
    return this.usernameInput;
  }

  /**
   * Returns the cancel button locator.
   */
  getCancelButton(): Locator {
    return this.cancelButton;
  }

  /**
   * Returns the reset button locator.
   */
  getResetPasswordButton(): Locator {
    return this.resetPasswordButton;
  }

  /**
   * Returns the reset success message locator.
   */
  getResetPasswordSuccessMessage(): Locator {
    return this.resetPasswordSuccessMessage;
  }

  /**
   * Returns the required-field validation message locator.
   */
  getRequiredMessages(): Locator {
    return this.requiredMessages;
  }
}
