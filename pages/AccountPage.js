// pages/SignupPage.js
const BasePage = require('./BasePage');

class AccountPage extends BasePage {
    get signinOrcreateAccountButton() { return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/sign_in_button")'); }
    get emailField() { return $('android=new UiSelector().className("android.widget.EditText")'); }
    get continueButton() { return $('android=new UiSelector().text("Continue")'); }
    get nameField() { return $('android=new UiSelector().className("android.widget.EditText").instance(0)'); }
    get passwordField() {
        return $('//android.widget.TextView[@text="Enter a password"]/..' +
            ' | ' +
            '//android.widget.TextView[@text="Enter your new password"]/..');
    }
    get skipBirthdateButton() { return $('android=new UiSelector().description("Skip")'); }
    get phoneField() { return $('android=new UiSelector().className("android.widget.EditText")'); }
    get otpPopup() { return $('android=new UiSelector().text("Verify Your Phone Number")'); }
    get otpCloseButton() { return $('android=new UiSelector().className("android.widget.Button").instance(1)'); }
    get profilePageIndicator() { return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/titleTV")'); }

    async clickSignInOrCreateAccount() {
        await this.tapElement(this.signinOrcreateAccountButton);
    }

    async enterEmail(email) {
        await this.enterText(this.emailField, email);
    }

    async enterName(name) {
        await this.enterText(this.nameField, name);
    }

    async enterPassword(password) {
        await this.enterText(this.passwordField, password);
    }

    async skipBirthdate() {
        await this.tapElement(this.skipBirthdateButton);
        await browser.pause(3000);
    }

    async enterPhoneNumber(phone) {
        await this.enterText(this.phoneField, phone);
        await browser.pause(3000);
    }

    async clickContinueButton() {
        await this.tapElement(this.continueButton);
    }

    async closeOtpPopup() {
        await this.waitForElement(this.otpPopup);
        await this.tapElement(this.otpCloseButton);
    }

    async isProfilePageLoaded() {
        await this.waitForElement(this.profilePageIndicator);
        return await this.profilePageIndicator.isDisplayed();
    }
}

module.exports = new AccountPage();
