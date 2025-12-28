// pages/SignupPage.js
const BasePage = require('./BasePage');

class CartPage extends BasePage {
    get clickAddToCartButton() { return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/addToCartBtn")'); }
    get productAddedTitle() {
        return $('android=new UiSelector().resourceId("com.q8.flowers.app:id/product_added_title_text")');
    }

    async clickAddToCart() {
        await this.tapElement(this.clickAddToCartButton);
    }

    async verifyProductAddedPageIsDisplayed() {
        await expect(this.productAddedTitle).toBeDisplayed();
    }
}
module.exports = new CartPage();
