import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_001 - Login with valid credentials @master @sanity @regression @web', async ({ page, loginPage, dashboardPage }) => {
  const credentials = getValidCredentials();

  await test.step('1) Navigate to the login page', async () => {
    await expect(page).toHaveURL(/\/auth\/login$/);
  });
  await test.step('2-4) Enter valid credentials and click Login', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
    await loginPage.submit();
  });

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  await expect(dashboardPage.getDashboardHeading()).toBeVisible();
  await expect(dashboardPage.getUsernameDisplay()).toBeVisible();
  await expect(dashboardPage.getUsernameDisplay()).toHaveText(/\S+/);
  console.log('TC_AUTH_001 completed successfully');
});
