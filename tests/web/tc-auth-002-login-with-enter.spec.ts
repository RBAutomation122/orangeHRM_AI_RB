import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_002 - Login using the Enter key @master @sanity @regression @web', async ({ page, loginPage }) => {
  const credentials = getValidCredentials();

  await test.step('1) Navigate to the login page', async () => {
    await expect(page).toHaveURL(/\/auth\/login$/);
  });
  await test.step('2-3) Enter valid credentials', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
    await loginPage.getPasswordInput().fill(credentials.password);
  });
  await test.step('4) Press Enter in the Password field', async () => {
    await loginPage.submitWithEnter();
  });

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  console.log('TC_AUTH_002 completed successfully');
});
