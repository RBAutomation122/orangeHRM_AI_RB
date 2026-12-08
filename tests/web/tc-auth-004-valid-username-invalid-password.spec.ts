import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials, invalidPassword } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_004 - Login with valid username and invalid password @master @regression @web', async ({ page, loginPage }) => {
  const credentials = getValidCredentials();

  await test.step('1-3) Enter a valid username and invalid password', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(invalidPassword);
  });
  await test.step('4) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getInvalidCredentialsAlert()).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_004 completed successfully');
});
