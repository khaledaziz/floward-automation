# Floward Automation - AI Coding Guidelines

## Project Overview
This is a WebdriverIO-based mobile automation framework using Cucumber BDD for testing the Floward Android app. It employs Appium for device interaction and follows the Page Object Model pattern.

## Architecture
- **Framework**: WebdriverIO v8 with Cucumber framework
- **Mobile Testing**: Appium with UiAutomator2 for Android
- **Pattern**: Page Object Model with inheritance from BasePage
- **Test Structure**: Gherkin features → Step definitions → Page objects

## Key Conventions

### Page Object Model
- All page classes extend `BasePage` for common WebDriver methods
- Use singleton pattern: export `new PageClass()` instances
- Element selectors use accessibility IDs: `$('~elementId')`
- Common actions: `click()`, `setValue()` with `waitForDisplayed()`

Example from `pages/SignupPage.js`:
```javascript
class SignupPage extends BasePage {
  get signupButton() { return $('~signupBtn'); }
  async signup(name, email, password) {
    await this.click(this.signupButton);
    // ...
  }
}
module.exports = new SignupPage();
```

### Step Definitions
- Import Cucumber keywords: `const { Given, When, Then } = require('@wdio/cucumber-framework');`
- Require page objects and test data
- Keep steps concise, delegate logic to page methods

### Configuration
- Main config: `config/wdio.conf.js`
- Specs: `features/**/*.feature`
- Steps: `step-definitions/**/*.js`
- Capabilities specify Floward app package/activity

### Running Tests
- Command: `npm test` (runs `wdio run config/wdio.conf.js`)
- Requires Appium server running on port 4723
- Android emulator/device connected

### Test Data
- Store in `test-data/` directory (e.g., `userData.js`)
- Export objects with test data properties

## Development Workflow
1. Add Gherkin scenarios in `features/`
2. Implement steps in `step-definitions/`
3. Create/update page objects in `pages/` if needed
4. Run tests with `npm test`

## Dependencies
- WebdriverIO CLI and services
- Cucumber framework
- Appium for mobile automation
- Reports generated in `reports/` directory