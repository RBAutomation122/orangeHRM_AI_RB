import { test, expect } from '../../fixtures/pageFixtures';
import { getValidCredentials } from '../../utils/orangeHrmAuthData';

test('TC_AUTH_009 - Login with empty password only @master @regression @web', async ({ page, loginPage }) => {
  const credentials = getValidCredentials();

  await test.step('1-2) Enter a valid username and leave Password empty', async () => {
    await loginPage.getUsernameInput().fill(credentials.username);
  });
  await test.step('3) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getRequiredMessages()).toHaveCount(1);
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_009 completed successfully');
});
