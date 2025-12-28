// pages/SignupPage.js
const BasePage = require('./BasePage');

class HomePage extends BasePage {
    async countryButton(countryName) {
        return $(`android=new UiSelector().text("${countryName}")`);
    }
    async cityButton(cityName) {
        return $(`android=new UiSelector().text("${cityName}")`);
    }
    get confirmIconChangeButton() { return $('android=new UiSelector().resourceId("android:id/button1")'); }
    get closeInvetationPopupButton() { return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/close_button")'); }
    get myAccountTab() { return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/navigation_bar_item_icon_view").instance(4)'); }
    get closeInvetationPopupButton() { return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/close_button")'); }
    get continueButton() { return $('android=new UiSelector().textContains("Continue").instance(0)'); }
    get firstItem() { return $('(//android.widget.ImageView)[5]'); }

    async selectLocation(country, city) {
        await this.tapElement(this.countryButton(country));
        await this.tapElement(this.cityButton(city));
        await this.confirmIconPopup();
        await this.closeInvitationPopup();
    }

    async tapContinueButton() {
        await this.tapElement(this.continueButton);
    }

    async closeInvitationPopup() {
        await this.tapElement(this.closeInvetationPopupButton);
    }

    async confirmIconPopup() {
        await this.tapElement(this.confirmIconChangeButton);
    }

    async openMyAccountTab() {
        await this.tapElement(this.myAccountTab);
    }

    async openFirstItem() {
        await this.tapElement(this.firstItem);
    }
}
module.exports = new HomePage();
