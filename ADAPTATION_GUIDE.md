# Quick Guide: Adapting Framework for Another Web App

This is a quick reference guide for testers to adapt this framework to test a different web application.

## 🎯 Quick Start Checklist

### Step 1: Configuration (5 minutes)
- [ ] Update `config/env.json` with your app's URL and credentials
- [ ] (Optional) Update `playwright.config.ts` if needed

### Step 2: Create Feature Files (15-30 minutes)
- [ ] Create `features/yourapp/` directory
- [ ] Write `.feature` files in Gherkin syntax
- [ ] Add appropriate tags (`@smoke`, `@regression`, etc.)

### Step 3: Create Page Objects (30-60 minutes)
- [ ] Create `pages/yourapp/` directory
- [ ] Create a page object class for each page you'll test
- [ ] Add methods for page interactions (click, fill, navigate, etc.)

### Step 4: Create Step Definitions (30-60 minutes)
- [ ] Create `step-definitions/yourapp.steps.ts`
- [ ] Map each Gherkin step to executable code
- [ ] Use page objects in step definitions

### Step 5: Test and Verify (15 minutes)
- [ ] Run `npm test` to execute tests
- [ ] Verify all tests pass
- [ ] Check screenshots/videos on failures

## 📝 Step-by-Step Instructions

### 1. Update Configuration

**File: `config/env.json`**
```json
{
  "yourapp": {
    "baseUrl": "https://your-app-url.com",
    "user": "test-user",
    "password": "test-password"
  }
}
```

### 2. Create Feature File

**File: `features/yourapp/login.feature`**
```gherkin
@smoke
Feature: User Login

    Scenario: Successful login
        Given I open the application
        When I login with valid credentials
        Then I should land on the dashboard
```

### 3. Create Page Object

**File: `pages/yourapp/LoginPage.ts`**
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
}
```

### 4. Create Step Definitions

**File: `step-definitions/yourapp.steps.ts`**
```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/yourapp/LoginPage";

Given("I open the application", async function () {
  const page = this.page;
  this.login = new LoginPage(page);
  await this.login.open();
});

When("I login with valid credentials", async function () {
  await this.login.login("test-user", "test-password");
});

Then("I should land on the dashboard", async function () {
  const page = this.page;
  await expect(page).toHaveURL(/dashboard/);
});
```

## 🔑 Key Concepts

### Page Object Pattern
- One class per page
- Methods represent user actions
- Selectors are encapsulated in the page object

### Step Definitions
- Map Gherkin steps to code
- Use `this.page` to access the browser page
- Store page objects in `this` context for reuse

### Feature Files
- Written in plain English (Gherkin)
- Describe what the user does, not how
- Use tags to organize tests

## 📋 Common Patterns

### Pattern 1: Simple Action Step
```typescript
When("I click the submit button", async function () {
  await this.page.click("#submit");
});
```

### Pattern 2: Step with Page Object
```typescript
When("I fill the login form", async function () {
  await this.loginPage.fillForm("user", "pass");
});
```

### Pattern 3: Assertion Step
```typescript
Then("I should see the welcome message", async function () {
  await expect(this.page.locator("#welcome")).toBeVisible();
});
```

### Pattern 4: Step with Data Table
```gherkin
When I fill the form with:
  | field | value |
  | name  | John  |
  | email | john@example.com |
```

```typescript
When("I fill the form with:", async function (dataTable) {
  const data = dataTable.hashes();
  for (const row of data) {
    await this.page.fill(`#${row.field}`, row.value);
  }
});
```

## 🛠️ Troubleshooting

### Issue: "Cannot find module"
**Solution**: Ensure file paths are correct and imports use proper relative paths

### Issue: "Element not found"
**Solution**: 
- Add waits: `await this.page.waitForSelector("#element")`
- Check selector is correct
- Verify element is visible before interaction

### Issue: "Step definition not found"
**Solution**: 
- Check step text matches exactly (case-sensitive)
- Ensure step definition file is in `step-definitions/` directory
- Verify file is loaded in `cucumber.js` config

### Issue: "Timeout error"
**Solution**: 
- Increase timeout in step: `{ timeout: 30000 }`
- Add explicit waits before assertions
- Check network/application performance

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)
- [Gherkin Syntax Reference](https://cucumber.io/docs/gherkin/reference/)

## 💡 Pro Tips

1. **Start Small**: Begin with one simple scenario, get it working, then expand
2. **Use Stable Selectors**: Prefer IDs or data-testid over CSS classes
3. **Reuse Steps**: Create generic steps that can be reused across scenarios
4. **Keep It Simple**: Each step should do one thing
5. **Test Locally First**: Verify tests work before committing
6. **Use Tags**: Organize tests with meaningful tags for easy filtering
7. **Document Selectors**: Add comments explaining complex selectors
8. **Handle Waits**: Always wait for elements before interacting

## 🎓 Learning Path

1. **Week 1**: Understand the framework structure
2. **Week 2**: Create simple feature files and step definitions
3. **Week 3**: Build page objects for your application
4. **Week 4**: Refactor and optimize your tests

---

**Remember**: The framework is a template. Adapt it to fit your application's needs!

