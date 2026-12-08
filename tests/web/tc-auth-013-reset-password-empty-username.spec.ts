import { test, expect } from '../../fixtures/pageFixtures';

test('TC_AUTH_013 - Reset password with an empty username @master @regression @web', async ({ page, loginPage, resetPasswordPage }) => {
  await test.step('1) Open the Forgot your password? flow', async () => {
    await loginPage.openForgotPassword();
  });
  await test.step('2-3) Submit the reset form with an empty username', async () => {
    await resetPasswordPage.submit();
  });

  await expect(page).toHaveURL(/requestPasswordResetCode/);
  await expect(resetPasswordPage.getRequiredMessages()).toBeVisible();
  console.log('TC_AUTH_013 completed successfully');
});
