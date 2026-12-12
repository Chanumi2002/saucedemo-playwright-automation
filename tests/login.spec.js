const {test, expect} = require('@playwright/test'); // always import test and expect from playwright/test

test('LOG-01: Login with valid credentials', async ({ page }) => {
await page.goto('https://www.saucedemo.com/'); // navigate to the login page
await page.locator('[data-test = "username"]').fill('standard_user'); // fill in the username
await page.locator('[data-test = "password"]').fill('secret_sauce'); // fill in the password
await page.locator('[data-test = "login-button"]').click();
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html'); // verify that the user is redirected to the inventory page after successful login
});

test('LOG-02: Login with invalid credentials', async ({ page }) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('standard_user'); 
await page.locator('[data-test = "password"]').fill('wrong_password'); 
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]'))
    .toHaveText('Epic sadface: Username and password do not match any user in this service');
});  

test('LOG -03: Login with locked out user', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('locked_out_user'); 
await page.locator('[data-test = "password"]').fill('secret_sauce'); 
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
});
    