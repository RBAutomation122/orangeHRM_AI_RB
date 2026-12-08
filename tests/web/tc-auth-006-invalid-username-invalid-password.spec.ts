import { test, expect } from '../../fixtures/pageFixtures';
import { invalidPassword, invalidUsername } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_006 - Login with invalid username and invalid password @master @regression @web', async ({ page, loginPage }) => {
  await test.step('1-2) Enter an invalid username and password', async () => {
    await loginPage.getUsernameInput().fill(invalidUsername);
    await loginPage.getPasswordInput().fill(invalidPassword);
  });
  await test.step('3) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getInvalidCredentialsAlert()).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_006 completed successfully');
});
