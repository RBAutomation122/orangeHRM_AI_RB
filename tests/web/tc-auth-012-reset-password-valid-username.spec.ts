/*import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_012 - Reset password with a valid username @master @regression @web', async ({ page, loginPage, resetPasswordPage }) => {
  const credentials = getValidCredentials();

  await test.step('1) Open the Forgot your password? flow', async () => {
    await loginPage.openForgotPassword();
  });
  await test.step('2-3) Submit a reset request for a valid username', async () => {
    await resetPasswordPage.fillUsername(credentials.username);
    await resetPasswordPage.submit();
  });

  await expect(resetPasswordPage.getResetPasswordSuccessMessage()).toBeVisible();
  console.log('TC_AUTH_012 completed successfully');
});

*/
