const { test, expect } = require('playwright/test');

const username = process.env.LOGIN_USERNAME;
const password = process.env.LOGIN_PASSWORD;
const loginUrl = 'https://rahulshettyacademy.com/client/#/auth/login';

test('requires email and password before login', async ({ page }) => {
  await page.goto(loginUrl);

  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  await expect(page.getByPlaceholder('email@example.com')).toBeVisible();
  await expect(page.getByPlaceholder('enter your passsword')).toBeVisible();

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('*Email is required')).toBeVisible();
  await expect(page.getByText('*Password is required')).toBeVisible();
});

test('logs in and shows the home page', async ({ page }) => {
  test.skip(!username || !password, 'Set LOGIN_USERNAME and LOGIN_PASSWORD to run this test');

  await page.goto(loginUrl);
  await page.getByPlaceholder('email@example.com').fill(username);
  await page.getByPlaceholder('enter your passsword').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/#\/dashboard\/dash/);
  await expect(page.getByText('HOME', { exact: true })).toBeVisible();
});
