import { test, expect } from '../../fixtures/pageFixtures';

test('TC_AUTH_007 - Login with empty username and password @master @regression @web', async ({ page, loginPage }) => {
  await test.step('1-2) Leave Username and Password empty', async () => {
    await expect(loginPage.getUsernameInput()).toBeEmpty();
    await expect(loginPage.getPasswordInput()).toBeEmpty();
  });
  await test.step('3) Click Login', async () => {
    await loginPage.submit();
  });

  await expect(loginPage.getRequiredMessages()).toHaveCount(2);
  await expect(page).toHaveURL(/\/auth\/login$/);
  console.log('TC_AUTH_007 completed successfully');
});
