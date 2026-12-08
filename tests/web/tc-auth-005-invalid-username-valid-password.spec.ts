import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials, invalidUsername } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_005 - Login with invalid username and valid password @master @regression @web', async ({ page, loginPage }) => {
  const credentials = getValidCredentials();

  await test.step('1-3) Enter an invalid username and valid password', async () => {
    await loginPage.getUsernameInput().fill(invalidUsername);
    await loginPage.getPasswordInput().fill(credentials.password);
  });
  await test.step('4) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getInvalidCredentialsAlert()).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_005 completed successfully');
});
