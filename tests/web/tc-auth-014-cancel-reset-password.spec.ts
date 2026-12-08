import { test, expect } from '../../fixtures/pageFixtures';

test('TC_AUTH_014 - Cancel Reset Password and return to login @master @regression @web', async ({ page, loginPage, resetPasswordPage }) => {
  await test.step('1) Open the Forgot your password? flow', async () => {
    await loginPage.openForgotPassword();
  });
  await test.step('2) Click Cancel', async () => {
    await resetPasswordPage.cancel();
  });

  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_014 completed successfully');
});
