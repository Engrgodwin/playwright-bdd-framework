# Playwright BDD Framework

A Behavior-Driven Development (BDD) testing framework using Playwright and Cucumber.js for end-to-end testing of web applications.

## 📋 Table of Contents

- [Overview](#overview)
- [Framework Architecture](#framework-architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Page Object Model](#page-object-model)
- [Configuration](#configuration)
- [CI/CD Integration](#cicd-integration)
- [Troubleshooting](#troubleshooting)
- [Adapting Framework for Another Web App](#adapting-framework-for-another-web-app)

## 🎯 Overview

This framework combines the power of:
- **Playwright**: Fast and reliable browser automation
- **Cucumber.js**: BDD framework for writing tests in plain English (Gherkin)
- **TypeScript**: Type-safe test code
- **Page Object Model**: Maintainable and reusable page interactions

The framework is designed to test the [SauceDemo](https://www.saucedemo.com/) e-commerce application, demonstrating:
- User authentication (login scenarios)
- Shopping cart operations
- Checkout processes

## 🏗️ Framework Architecture

### How It Works Together

```
┌─────────────────────────────────────────────────────────────┐
│                    Feature Files (.feature)                  │
│              (Gherkin - Plain English Scenarios)             │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              Step Definitions (.steps.ts)                    │
│         (Maps Gherkin steps to executable code)              │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              Page Objects (.ts)                              │
│         (Encapsulates page interactions)                     │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              Playwright Browser API                          │
│         (Executes browser automation)                        │
└─────────────────────────────────────────────────────────────┘
```

### Component Flow

1. **Feature Files**: Define test scenarios in Gherkin syntax
2. **Step Definitions**: Implement the steps using Playwright
3. **Page Objects**: Encapsulate page-specific logic
4. **World Context**: Manages browser, context, and page instances
5. **Hooks**: Handles setup and teardown

### World Context Setup

The framework uses a custom World class that extends Cucumber's World to provide Playwright browser instances:

- **Before each scenario**: A new browser, context, and page are created
- **During scenarios**: Step definitions access `this.page` for browser interactions
- **After each scenario**: Browser resources are cleaned up automatically

This ensures test isolation and proper resource management.

## 📦 Prerequisites

- **Node.js**: v18.0.0 or higher (currently using v24.3.0)
- **npm**: v9.0.0 or higher
- **TypeScript**: v5.1.0 or higher

## 🚀 Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd playwright-bdd-framework
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

4. **Verify installation**:
   ```bash
   npm test
   ```

## 📁 Project Structure

```
playwright-bdd-framework/
├── config/
│   └── env.json                 # Environment configuration
├── features/
│   └── saucedemo/
│       ├── login.feature         # Login test scenarios
│       ├── cart.feature          # Cart test scenarios
│       └── checkout.feature      # Checkout test scenarios
├── pages/
│   └── saucedemo/
│       ├── LoginPage.ts         # Login page object
│       ├── ProductsPage.ts       # Products page object
│       └── CheckoutPage.ts       # Checkout page object
├── step-definitions/
│   └── saucedemo.steps.ts        # Step definitions for all features
├── support/
│   ├── world.ts                  # Custom world context setup
│   └── hooks.ts                  # Before/After hooks
├── cucumber.js                   # Cucumber configuration
├── playwright.config.ts          # Playwright configuration
├── package.json                  # Project dependencies
└── README.md                     # This file
```

## 🧪 Running Tests

### Basic Commands

**Run all tests**:
```bash
npm test
```

**Run tests in headed mode** (see browser):
```bash
npm run test:headed
```

**Run smoke tests only**:
```bash
npm run test:smoke
```

**Run regression tests only**:
```bash
npm run test:regression
```

**Run tests in parallel** (4 workers):
```bash
npm run test:parallel
```

**View test report**:
```bash
npm run report
```

### Advanced Options

**Run specific feature file**:
```bash
npx cucumber-js features/saucedemo/login.feature
```

**Run with specific tags**:
```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@regression"
```

**Run with custom format**:
```bash
npx cucumber-js --format json:report.json
npx cucumber-js --format html:report.html
```

**Run with debug mode**:
```bash
PWDEBUG=1 npm test
```

## ✍️ Writing Tests

### Feature Files

Feature files use Gherkin syntax to describe test scenarios:

```gherkin
@smoke
Feature: Login

    Scenario: Successful login
        Given I open Saucedemo
        When I login with valid credentials
        Then I should land on product page
```

### Step Definitions

Step definitions map Gherkin steps to executable code:

```typescript
Given("I open Saucedemo", async function () {
  const page = this.page;
  this.login = new LoginPage(page);
  await this.login.open();
});
```

### Tags

Use tags to organize and filter tests:
- `@smoke`: Critical path tests
- `@regression`: Full test suite

## 🎨 Page Object Model

Page Objects encapsulate page-specific interactions:

```typescript
export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async login(username: string, password: string) {
    await this.page.fill("#user-name", username);
    await this.page.fill("#password", password);
    await this.page.click("#login-button");
  }
}
```

### Benefits

- **Reusability**: Use page objects across multiple tests
- **Maintainability**: Update selectors in one place
- **Readability**: Clear, descriptive method names

## ⚙️ Configuration

### Cucumber Configuration (`cucumber.js`)

The framework uses a JavaScript configuration file for Cucumber.js:

```javascript
module.exports = {
  default: {
    require: [
      "./step-definitions/**/*.ts",
      "./support/**/*.ts"
    ],
    requireModule: ["ts-node/register"],
    paths: ["./features/**/*.feature"],
    format: ["progress", "summary"],
    timeout: 60000
  }
};
```

**Key Configuration Points:**
- `require`: Specifies paths to step definitions and support files
- `requireModule`: Enables TypeScript support via ts-node
- `paths`: Location of feature files
- `timeout`: Maximum time for each step (60 seconds)

### TypeScript Configuration (`tsconfig.json`)

The TypeScript configuration enables proper module resolution and compilation:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "strict": true
  },
  "ts-node": {
    "transpileOnly": true,
    "files": true,
    "esm": false,
    "compilerOptions": {
      "module": "commonjs"
    }
  }
}
```

This configuration ensures that:
- TypeScript files are transpiled to CommonJS for Node.js compatibility
- Module imports resolve correctly
- ts-node can process TypeScript files on-the-fly

### Playwright Configuration (`playwright.config.ts`)

```typescript
import { defineConfig } from "@playwright/test";

export default defineConfig({
  timeout: 60000,
  retries: 1,
  reporter: [["html"]],
  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure"
  }
});
```

### Environment Configuration (`config/env.json`)

```json
{
  "saucedemo": {
    "baseUrl": "https://www.saucedemo.com",
    "user": "standard_user",
    "password": "secret_sauce"
  }
}
```

## 🔄 CI/CD Integration

### Docker

Build and run tests in Docker:

```bash
docker-compose up --build
```

Or using Dockerfile directly:

```bash
docker build -t playwright-tests .
docker run playwright-tests
```

### Jenkins

The framework includes a `Jenkinsfile` for Jenkins CI/CD:

```groovy
pipeline {
  agent any
  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install --with-deps'
      }
    }
    stage('Run Tests') {
      steps {
        sh 'npm run test'
      }
    }
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**Issue**: Tests fail with "undefined step" errors
- **Solution**: Ensure step definitions match the Gherkin steps exactly (case-sensitive)

**Issue**: Browser not launching
- **Solution**: Run `npx playwright install` to install browser binaries

**Issue**: TypeScript compilation errors
- **Solution**: Ensure `ts-node` is installed and configured correctly

**Issue**: Tests timeout
- **Solution**: Increase timeout in `cucumber.config.ts` or `playwright.config.ts`

**Issue**: Page object not initialized
- **Solution**: Ensure `this.page` is available in step definitions (set up in `world.ts`)

### Debug Mode

Run tests with debug mode to see detailed execution:

```bash
PWDEBUG=1 npm test
```

### View Screenshots and Videos

On test failure, screenshots and videos are saved to:
- `test-results/` directory

View them with:
```bash
npx playwright show-report
```

## 📊 Test Scenarios

### Login Tests (`@smoke`)
- ✅ Successful login
- ✅ Invalid login credentials
- ✅ Locked out user

### Cart Tests (`@regression`)
- ✅ Add item to cart
- ✅ Remove item from cart

### Checkout Tests (`@regression`)
- ✅ Complete checkout flow
- ✅ Checkout validation (missing information)

## 🔧 Development

### Adding New Tests

1. Create or update feature file in `features/`
2. Write step definitions in `step-definitions/`
3. Create/update page objects in `pages/`
4. Run tests: `npm test`

### Best Practices

1. **Use Page Object Model**: Encapsulate page interactions
2. **Keep steps reusable**: Write generic step definitions
3. **Use tags**: Organize tests with meaningful tags
4. **Handle async properly**: Use `async/await` consistently
5. **Clean up resources**: Close pages/browsers in hooks

## 🔄 Adapting Framework for Another Web App

This guide will walk you through the steps to adapt this framework to test a different web application.

### Step 1: Update Configuration Files

#### 1.1 Update Environment Configuration

Edit `config/env.json` with your application's details:

```json
{
  "yourapp": {
    "baseUrl": "https://your-app-url.com",
    "user": "your-username",
    "password": "your-password"
  }
}
```

#### 1.2 Update Playwright Configuration (Optional)

If needed, modify `playwright.config.ts` for your application's specific requirements:

```typescript
export default defineConfig({
  timeout: 60000,
  retries: 1,
  reporter: [["html"]],
  use: {
    headless: true,
    baseURL: "https://your-app-url.com", // Add if you want a base URL
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure"
  }
});
```

### Step 2: Create Feature Files

#### 2.1 Create Feature Directory Structure

Create a new directory for your application's features:

```bash
mkdir -p features/yourapp
```

#### 2.2 Write Feature Files

Create `.feature` files describing your test scenarios:

**Example: `features/yourapp/login.feature`**

```gherkin
@smoke
Feature: User Login

    Scenario: Successful login
        Given I open the application
        When I login with valid credentials
        Then I should land on the dashboard

    Scenario: Invalid login
        When I login with invalid credentials
        Then I should see error message
```

**Example: `features/yourapp/dashboard.feature`**

```gherkin
@regression
Feature: Dashboard

    Scenario: View user profile
        Given I login successfully
        When I navigate to profile
        Then I should see my profile information
```

### Step 3: Create Page Objects

#### 3.1 Create Page Object Directory

```bash
mkdir -p pages/yourapp
```

#### 3.2 Create Page Object Classes

**Example: `pages/yourapp/LoginPage.ts`**

```typescript
import { Page } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto("https://your-app-url.com/login");
  }

  async login(username: string, password: string) {
    await this.page.fill("#username", username);
    await this.page.fill("#password", password);
    await this.page.click("#login-button");
  }

  async getErrorMessage() {
    return await this.page.locator(".error-message").textContent();
  }
}
```

**Example: `pages/yourapp/DashboardPage.ts`**

```typescript
import { Page } from "@playwright/test";

export class DashboardPage {
  constructor(private page: Page) {}

  async navigateToProfile() {
    await this.page.click("#profile-link");
  }

  async getProfileName() {
    return await this.page.locator("#profile-name").textContent();
  }
}
```

**Tips for Creating Page Objects:**
- Use descriptive method names
- Keep methods focused on single actions
- Return values when you need to assert them
- Use data-testid attributes when available (more stable than CSS selectors)

### Step 4: Create Step Definitions

#### 4.1 Create Step Definitions File

Create `step-definitions/yourapp.steps.ts`:

```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/yourapp/LoginPage";
import { DashboardPage } from "../pages/yourapp/DashboardPage";

Given("I open the application", async function () {
  const page = this.page;
  this.login = new LoginPage(page);
  this.dashboard = new DashboardPage(page);
  await this.login.open();
});

When("I login with valid credentials", async function () {
  const page = this.page;
  if (!this.login) {
    this.login = new LoginPage(page);
  }
  // Read from config or use environment variables
  await this.login.login("your-username", "your-password");
});

Then("I should land on the dashboard", async function () {
  const page = this.page;
  await expect(page).toHaveURL(/dashboard/);
});

When("I login with invalid credentials", async function () {
  const page = this.page;
  if (!this.login) {
    this.login = new LoginPage(page);
    await this.login.open();
  }
  await this.login.login("wrong", "wrong");
});

Then("I should see error message", async function () {
  const page = this.page;
  await expect(page.locator(".error-message")).toBeVisible();
});

Given("I login successfully", async function () {
  const page = this.page;
  this.login = new LoginPage(page);
  this.dashboard = new DashboardPage(page);
  await this.login.open();
  await this.login.login("your-username", "your-password");
});

When("I navigate to profile", async function () {
  const page = this.page;
  if (!this.dashboard) {
    this.dashboard = new DashboardPage(page);
  }
  await this.dashboard.navigateToProfile();
});

Then("I should see my profile information", async function () {
  const page = this.page;
  await expect(page.locator("#profile-name")).toBeVisible();
});
```

### Step 5: Update World Context (If Needed)

If you need custom setup/teardown, modify `support/world.ts`:

```typescript
export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  
  // Add custom properties for your app
  apiToken?: string;
  userId?: string;

  async init() {
    this.browser = await chromium.launch({
      headless: process.env.HEADLESS !== "false",
    });
    this.context = await this.browser.newContext({
      // Add custom context options if needed
      viewport: { width: 1920, height: 1080 },
    });
    this.page = await this.context.newPage();
  }

  async destroy() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}
```

### Step 6: Update Hooks (If Needed)

Modify `support/hooks.ts` for custom setup/teardown:

```typescript
import { Before, After } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

Before(async function (this: CustomWorld) {
  await this.init();
  // Add any pre-scenario setup here
  // e.g., clear cookies, set up test data
});

After(async function (this: CustomWorld, scenario) {
  // Take screenshot on failure
  if (scenario.result?.status === "FAILED") {
    await this.page.screenshot({ 
      path: `test-results/screenshots/${scenario.pickle.name}.png` 
    });
  }
  await this.destroy();
});
```

### Step 7: Run and Verify

#### 7.1 Run Your Tests

```bash
# Run all tests
npm test

# Run specific feature
npx cucumber-js features/yourapp/login.feature

# Run with specific tag
npm run test:smoke
```

#### 7.2 Verify Test Execution

Check that:
- ✅ Tests execute without errors
- ✅ Page objects are initialized correctly
- ✅ Assertions work as expected
- ✅ Screenshots/videos are captured on failure

### Step 8: Best Practices Checklist

- [ ] **Use Page Object Model**: Encapsulate all page interactions in page objects
- [ ] **Reusable Steps**: Create generic step definitions that can be reused
- [ ] **Meaningful Tags**: Use tags like `@smoke`, `@regression`, `@critical` to organize tests
- [ ] [ ] **Wait for Elements**: Always wait for elements before interacting
- [ ] **Error Handling**: Add proper error handling and meaningful error messages
- [ ] **Data Management**: Use config files or environment variables for test data
- [ ] **Selectors**: Prefer stable selectors (data-testid, IDs) over CSS classes
- [ ] **Clean Code**: Keep step definitions simple and delegate complex logic to page objects

### Step 9: Common Adaptations

#### 9.1 Different Authentication Methods

**For OAuth/SSO:**
```typescript
async loginWithOAuth() {
  await this.page.click("#oauth-login");
  // Handle OAuth flow
  await this.page.waitForURL(/dashboard/);
}
```

**For API Token:**
```typescript
async loginWithToken(token: string) {
  await this.page.evaluate((t) => {
    localStorage.setItem("token", t);
  }, token);
  await this.page.reload();
}
```

#### 9.2 Handling Different Environments

Create environment-specific configs:

```typescript
// config/env.json
{
  "dev": {
    "baseUrl": "https://dev.yourapp.com"
  },
  "staging": {
    "baseUrl": "https://staging.yourapp.com"
  },
  "prod": {
    "baseUrl": "https://yourapp.com"
  }
}
```

Use in step definitions:
```typescript
import envConfig from "../config/env.json";
const baseUrl = envConfig[process.env.ENV || "dev"].baseUrl;
```

#### 9.3 Adding API Testing

You can combine API and UI testing:

```typescript
import { request } from "@playwright/test";

Given("I have created a user via API", async function () {
  const apiContext = await request.newContext();
  const response = await apiContext.post("https://api.yourapp.com/users", {
    data: { name: "Test User", email: "test@example.com" }
  });
  this.userId = (await response.json()).id;
});
```

### Step 10: Maintenance Tips

1. **Keep Selectors Updated**: When UI changes, update selectors in page objects only
2. **Version Control**: Commit feature files, step definitions, and page objects
3. **Documentation**: Keep feature files readable and self-documenting
4. **Regular Review**: Refactor step definitions to remove duplication
5. **Test Data**: Keep test data separate from test code

### Quick Reference: File Mapping

| Current (SauceDemo) | New App |
|---------------------|---------|
| `features/saucedemo/` | `features/yourapp/` |
| `pages/saucedemo/LoginPage.ts` | `pages/yourapp/LoginPage.ts` |
| `step-definitions/saucedemo.steps.ts` | `step-definitions/yourapp.steps.ts` |
| `config/env.json` (saucedemo section) | `config/env.json` (yourapp section) |

### Example: Complete Migration Checklist

```
□ 1. Update config/env.json with new app URL and credentials
□ 2. Create features/yourapp/ directory
□ 3. Write feature files in Gherkin syntax
□ 4. Create pages/yourapp/ directory
□ 5. Create page object classes for each page
□ 6. Create step-definitions/yourapp.steps.ts
□ 7. Implement step definitions using page objects
□ 8. Update world.ts if custom setup needed
□ 9. Update hooks.ts if custom teardown needed
□ 10. Run tests and verify they pass
□ 11. Add tags to organize test suites
□ 12. Update README with app-specific information
```

### Need Help?

- Check existing step definitions for patterns
- Review page objects for examples
- Refer to [Playwright Documentation](https://playwright.dev)
- Refer to [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)

## 📝 License

This project is for educational and testing purposes.

## 🤝 Contributing

1. Follow the existing code structure
2. Write clear, descriptive step definitions
3. Add appropriate tags to scenarios
4. Test your changes before committing

---

**Happy Testing! 🚀**

