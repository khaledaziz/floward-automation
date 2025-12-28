// pages/BasePage.js
class BasePage {
    async waitForElement(target, timeout = 20000) {
        let element;

        if (typeof target === 'string') {
            element = await $(target);
        } else {
            element = await target; // 👈 CRITICAL FIX
        }

        await element.waitForDisplayed({ timeout });
        return element;
    }

    async tapElement(target) {
        const element = await this.waitForElement(target);
        await element.click();
    }

    async enterText(locator, text) {
        const element = await this.waitForElement(locator);
        await element.setValue(text);
    }

    async getElementText(locator) {
        const element = await this.waitForElement(locator);
        return await element.getText();
    }

    async isElementDisplayed(locator) {
        try {
            const element = await $(locator);
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }
}

module.exports = BasePage;