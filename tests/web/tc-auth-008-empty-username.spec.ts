import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_008 - Login with empty username only @master @regression @web', async ({ page, loginPage }) => {
  const credentials = getValidCredentials();

  await test.step('1-2) Leave Username empty and enter a valid password', async () => {
    await loginPage.getPasswordInput().fill(credentials.password);
  });
  await test.step('3) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getRequiredMessages()).toHaveCount(1);
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_008 completed successfully');
});
