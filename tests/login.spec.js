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

test('LOG-04: Login with empty username', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('');
await page.locator('[data-test = "password"]').fill('secret_sauce');
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Username is required');
});

test('LOG-05: Login with empty password', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('standard_user');
await page.locator('[data-test = "password"]').fill('');
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Password is required');
});

test('LOG-06: Login with invalid username', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('wrong_user');
await page.locator('[data-test = "password"]').fill('secret_sauce');
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('LOG-07: Username with leading/trailing spaces', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('  standard_user '); 
await page.locator('[data-test = "password"]').fill('secret_sauce'); 
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('LOG-08: Username in wrong case', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('STANDARD_USER');
await page.locator('[data-test = "password"]').fill('secret_sauce');
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('LOG-09: Password in wrong case', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('standard_user');
await page.locator('[data-test = "password"]').fill('SECRET_SAUCE');
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('LOG -10: Login with special characters in usename' ,async({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test = "username"]').fill('12@#,*');
await page.locator('[data-test = "password"]').fill('secret_sauce');
await page.locator('[data-test = "login-button"]').click();
await expect(page.locator('[data-test = "error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('LOG 11:Press Enter to submit the form' ,async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test= "username"]').fill('standard_user');
await page.locator('[data-test = "password"]').fill('secret_sauce');
await page.locator('[data-test = "password"]').press('Enter');
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html'); 
});


test('LOG-12: Password field masking', async ({page}) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').fill('standard_user');
await page.locator('[data-test="password"]').fill('secret_sauce');
await expect(page.locator('[data-test="password"]')).toHaveAttribute('type', 'password');
});



test('LOG-13: Logout from the menu', async ({page}) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Open menu
    await page.locator('#react-burger-menu-btn').click();

    // Click logout
    await page.locator('[data-test="logout-sidebar-link"]').click();

    // Verify logout
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

});



test('LOG-14: Browser back after logout', async ({page}) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Logout
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();

    // Browser back
    await page.goBack();

    // Verify user is not logged in
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

});


test('LOG-15: Access inventory page without login', async ({page}) => {

    // Directly open inventory page
    await page.goto('https://www.saucedemo.com/inventory.html');

    // Verify redirect to login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // Verify login button is visible
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

});