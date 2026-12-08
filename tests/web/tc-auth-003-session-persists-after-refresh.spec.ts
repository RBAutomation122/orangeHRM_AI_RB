import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_003 - Session persists after page refresh @master @regression @web', async ({ page, loginPage, dashboardPage }) => {
  const credentials = getValidCredentials();

  await test.step('1-2) Log in with valid credentials', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
    await loginPage.submit();
  });
  await test.step('3) Reload the page', async () => {
    await page.reload();
  });

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  await expect(dashboardPage.getDashboardHeading()).toBeVisible();
  console.log('TC_AUTH_003 completed successfully');
});
