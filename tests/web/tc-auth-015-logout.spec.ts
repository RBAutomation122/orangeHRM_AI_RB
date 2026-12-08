import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_015 - Logout from the application @master @regression @e2e @web', async ({ page, loginPage, dashboardPage }) => {
  const credentials = getValidCredentials();

  await test.step('1) Log in with valid credentials', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
    await loginPage.submit();
  });
  await test.step('2-3) Open the user menu and log out', async () => {
    await dashboardPage.logout();
  });

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(loginPage.getUsernameInput()).toBeEmpty();
  await expect(loginPage.getPasswordInput()).toBeEmpty();
  console.log('TC_AUTH_015 completed successfully');
});
