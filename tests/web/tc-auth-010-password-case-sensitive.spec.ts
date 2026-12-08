import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_010 - Password is case-sensitive @master @regression @web', async ({ page, loginPage }) => {
  const credentials = getValidCredentials();
  const differentCasePassword = credentials.password.toUpperCase() === credentials.password
    ? credentials.password.toLowerCase()
    : credentials.password.toUpperCase();

  if (differentCasePassword === credentials.password) {
    throw new Error('APP_PASSWORD must contain letters to test password case sensitivity.');
  }

  await test.step('1-3) Enter the valid username and a differently cased password', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(differentCasePassword);
  });
  await test.step('4) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getInvalidCredentialsAlert()).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_010 completed successfully');
});
