export function getValidCredentials(): { username: string; password: string } {
  const username = process.env.APP_USERNAME;
  const password = process.env.APP_PASSWORD;

  if (!username || !password) {
    throw new Error('APP_USERNAME and APP_PASSWORD must be set to run OrangeHRM authentication tests.');
  }

  return { username, password };
}

export const invalidUsername = 'invalid-user';
export const invalidPassword = 'wrong-password';
