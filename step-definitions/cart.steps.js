import { Given, When, Then, And } from '@wdio/cucumber-framework';
const HomePage = require('../pages/HomePage');
const AccountPage = require('../pages/AccountPage');
import { expect } from 'chai';  
const CartPage = require('../pages/CartPage');

When('I click on first item in home page', async function () {
    await HomePage.openFirstItem();
});

When('I click add to the cart', async function () {
    await CartPage.clickAddToCart();
});

Then('product added page should be displayed', async function () {
    await CartPage.verifyProductAddedPageIsDisplayed();
});
