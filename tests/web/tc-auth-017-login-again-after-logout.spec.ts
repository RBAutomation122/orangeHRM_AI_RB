import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_017 - Login again after logout @master @regression @e2e @web', async ({ page, loginPage, dashboardPage }) => {
  const credentials = getValidCredentials();

  await test.step('1) Log in and log out', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
    await loginPage.submit();
    await dashboardPage.logout();
  });
  await test.step('2) Log in again with valid credentials', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
    await loginPage.submit();
  });

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  await expect(dashboardPage.getDashboardHeading()).toBeVisible();
  console.log('TC_AUTH_017 completed successfully');
});
