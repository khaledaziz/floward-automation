
import path from 'path';

export const config = {
  runner: 'local',
  port: 4723,
  maxInstances: 1,

  specs: ['../features/**/*.feature'],

  framework: 'cucumber',

  cucumberOpts: {
    import: ['./step-definitions/**/*.js'],
    timeout: 60000
  },

  services: [
    ['appium', { command: 'appium' }]
  ],

  capabilities: [{
    "platformName": "Android",
    "appium:automationName": "UiAutomator2",
    "appium:deviceName": "emulator-5554",
    "appium:app": path.resolve('app/FlowardOnlineFlowers.apk'),
    "appium:ensureWebviewsHavePages": true,
    "appium:nativeWebScreenshot": true,
    "appium:newCommandTimeout": 3600,
    "appium:connectHardwareKeyboard": true,
    "appium:appPackage": "com.q8.flowers.app",
    "appium:appActivity": "com.q8.flowers.app.presentation.home.HomeScreen",
    'appium:autoGrantPermissions': true,
    'appium:autoAcceptAlerts': true,
    'appium:noReset': false,
    'appium:dontStopAppOnReset': false,
    'appium:fullReset': true
  }],

  beforeScenario: async function () {
    await driver.terminateApp('com.q8.flowers.app');
    await driver.activateApp('com.q8.flowers.app');
  },

  afterScenario: async function () {
  }
};
