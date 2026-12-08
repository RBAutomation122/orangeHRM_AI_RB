import { test, expect } from '../../fixtures/pageFixtures';

test('TC_AUTH_011 - Navigate to Reset Password page @master @regression @web', async ({ page, loginPage, resetPasswordPage }) => {
  await test.step('1) Navigate to the login page', async () => {
    await expect(page).toHaveURL(/\/auth\/login$/);
  });
  await test.step('2) Click Forgot your password?', async () => {
    await loginPage.openForgotPassword();
  });

  await expect(resetPasswordPage.getHeading()).toBeVisible();
  await expect(resetPasswordPage.getUsernameInput()).toBeVisible();
  await expect(resetPasswordPage.getCancelButton()).toBeVisible();
  await expect(resetPasswordPage.getResetPasswordButton()).toBeVisible();
  console.log('TC_AUTH_011 completed successfully');
});
