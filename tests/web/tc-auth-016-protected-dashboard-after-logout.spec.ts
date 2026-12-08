import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_016 - Protected page is not accessible after logout @master @regression @e2e @web', async ({ page, loginPage, dashboardPage }) => {
  const credentials = getValidCredentials();

  await test.step('1) Log in and log out', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
    await loginPage.submit();
    await dashboardPage.logout();
  });
  await test.step('2) Navigate directly to the Dashboard URL', async () => {
    await dashboardPage.openDashboard();
  });

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(dashboardPage.getDashboardHeading()).toHaveCount(0);
  console.log('TC_AUTH_016 completed successfully');
});
