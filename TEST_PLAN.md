# SauceDemo Test Plan

**Application:** https://www.saucedemo.com
**Tools:** Playwright, TypeScript, Page Object Model, GitHub Actions
**Browsers:** Chromium, Firefox, WebKit

## 1. Scope

**In scope:** login, products, cart, checkout, menu and navigation, special user accounts, basic cross-browser and responsive checks.

**Out of scope:** performance and load testing, security testing, accessibility audits.

## 2. Test Data

### Users

All users share the password `secret_sauce`.

| Username | Purpose |
|---|---|
| `standard_user` | Normal flows |
| `locked_out_user` | Locked account |
| `problem_user` | Bug hunting |
| `performance_glitch_user` | Slow login |
| `error_user` | Error handling |
| `visual_user` | Visual differences |

### Invalid login data (data-driven)

| Username | Password | Purpose |
|---|---|---|
| `invalid_user` | `secret_sauce` | Invalid username |
| `standard_user` | `wrong_password` | Wrong password |
| ` standard_user ` | `secret_sauce` | Leading/trailing spaces |
| `STANDARD_USER` | `secret_sauce` | Username case sensitivity |
| `standard_user` | `SECRET_SAUCE` | Password case sensitivity |
| `' OR 1=1 --` | `secret_sauce` | Special characters |

### Checkout data

First name: `John`, last name: `Smith`, postal code: `10001`.

## 3. Test Cases

### 3.1 Login (LOG)

| ID | Test case | Expected result |
|---|---|---|
| LOG-01 | Login with valid credentials | Products page opens |
| LOG-02 | Login with wrong password | Error: username and password do not match |
| LOG-03 | Login with locked-out user | Error: user has been locked out |
| LOG-04 | Login with empty username | Error: Username is required |
| LOG-05 | Login with empty password | Error: Password is required |
| LOG-06 | Login with invalid username | Error: username and password do not match |
| LOG-07 | Username with leading/trailing spaces | Login fails with an error |
| LOG-08 | Username in wrong case (`STANDARD_USER`) | Login fails with an error |
| LOG-09 | Password in wrong case | Login fails with an error |
| LOG-10 | SQL/special characters in username | Login fails with an error |
| LOG-11 | Press Enter to submit the form | Login works |
| LOG-12 | Password field masking | Characters are hidden |
| LOG-13 | Logout from the menu | Returns to login page |
| LOG-14 | Browser back after logout | Products page is not accessible |
| LOG-15 | Open `/inventory.html` without logging in | Redirected to login with an access error |

### 3.2 Products (PRD)

| ID | Test case | Expected result |
|---|---|---|
| PRD-01 | View product list | 6 products, each with image, name, price and button |
| PRD-02 | Sort by name A to Z | Alphabetical order |
| PRD-03 | Sort by name Z to A | Reverse alphabetical order |
| PRD-04 | Sort by price low to high | Cheapest first |
| PRD-05 | Sort by price high to low | Most expensive first |
| PRD-06 | Add one product | Badge shows 1, button changes to Remove |
| PRD-07 | Add multiple products | Badge shows correct count |
| PRD-08 | Remove a product from the list | Badge updates or disappears, button returns to Add |
| PRD-09 | Open product details and go back | Correct name, price and description; Back returns to list |

### 3.3 Cart (CRT)

| ID | Test case | Expected result |
|---|---|---|
| CRT-01 | Add one product and open cart | Correct name, price and quantity 1 |
| CRT-02 | Add multiple products and open cart | All products listed with correct prices |
| CRT-03 | Remove a product in the cart | Product removed, badge updated |
| CRT-04 | Click Continue Shopping | Returns to products page |
| CRT-05 | Navigate away and back to cart | Items are still there |
| CRT-06 | Open cart with no products | Empty cart, no errors |
| CRT-07 | Click Checkout with empty cart | Observe and document behavior |
| CRT-08 | Click a product name in the cart | Opens that product's details page |

### 3.4 Checkout (CHK)

| ID | Test case | Expected result |
|---|---|---|
| CHK-01 | Empty first name | Error: First Name is required |
| CHK-02 | Empty last name | Error: Last Name is required |
| CHK-03 | Empty postal code | Error: Postal Code is required |
| CHK-04 | Cancel on the information page | Returns to cart |
| CHK-05 | Overview page items | Correct products and prices |
| CHK-06 | Overview totals with multiple products | Item total is the sum of prices, tax is 8%, total = item total + tax |
| CHK-07 | Cancel on the overview page | Returns to products page |
| CHK-08 | Complete order with valid details | "Thank you for your order" is shown |
| CHK-09 | Cart after completing an order | Cart is empty, no badge |
| CHK-10 | Unusual input (very long text, special characters, letters in postal code) | Observe and document behavior |

### 3.5 Menu and Navigation (NAV)

| ID | Test case | Expected result |
|---|---|---|
| NAV-01 | Open and close the burger menu | Menu shows and hides |
| NAV-02 | Click All Items | Goes to products page |
| NAV-03 | Click Reset App State | Cart is cleared, badge removed |

### 3.6 Special Users (USR) – exploratory

| ID | User | Test case | Expected result |
|---|---|---|---|
| USR-01 | `problem_user` | Check product images | Document any wrong images |
| USR-02 | `problem_user` | Add and remove products | Document any broken buttons |
| USR-03 | `problem_user` | Complete checkout | Document any failures |
| USR-04 | `error_user` | Sort, add products and checkout | Document any errors |
| USR-05 | `performance_glitch_user` | Measure login time | Record the time and compare with `standard_user` |

### 3.7 Non-Functional (NF)

| ID | Test case | Expected result |
|---|---|---|
| NF-01 | Run the main flow in Chromium, Firefox and WebKit | Same behavior in all three |
| NF-02 | Mobile viewport (375 × 667) | Layout is usable |
| NF-03 | Keyboard navigation on the login form | Logical focus order |

## 4. Automation Approach

- **Automate:** LOG, PRD, CRT, CHK and NAV. Automate NF where practical.
- **Exploratory:** USR cases. Report real defects as bugs and mark the related tests with `test.fail()` or `test.fixme()` and a comment.
- **Data-driven:** LOG-06 to LOG-10 run from one test that loops over the invalid login data table.
- **Naming:** put the ID in each test title, for example `LOG-02: wrong password shows error`.
- **Tags:** `@smoke` for LOG-01, PRD-06, CRT-01 and CHK-08. Everything else is `@regression`.
- **Evidence:** screenshots and traces on failure. Log defects as bug reports in `docs/bugs/`.

## 5. Summary

| Area | Cases |
|---|---:|
| Login | 15 |
| Products | 9 |
| Cart | 8 |
| Checkout | 10 |
| Menu and Navigation | 3 |
| Special Users | 5 |
| Non-Functional | 3 |
| **Total** | **53** |