# SauceDemo Playwright Automation

End-to-end test automation framework for https://www.saucedemo.com,
built with Playwright and JavaScript.

## Tech Stack
Playwright, JavaScript, Node.js, GitHub Actions

## What is Covered
- Login (valid, invalid password, locked-out user, empty fields)
- Products (sorting, add to cart, remove from cart)
- Cart (item count, correct prices)
- Checkout (required fields, total calculation, order complete)

## Features
- Page Object Model design
- Data-driven tests (test data kept in JSON)
- HTML report with screenshots on failure
- Cross-browser runs (Chromium, Firefox, WebKit)
- Smoke and regression test tags
- CI pipeline with GitHub Actions

## Project Structure
pages/        page objects
tests/        test files
test-data/    users and checkout data

## How to Run
1. git clone https://github.com/YOUR-USERNAME/saucedemo-playwright-automation.git
2. cd saucedemo-playwright-automation
3. npm install
4. npx playwright install
5. npx playwright test
6. npx playwright show-report

## Reports
(add a screenshot of your HTML report here)

## CI
(add your GitHub Actions badge here)
