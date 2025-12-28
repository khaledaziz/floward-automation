import { Given, When, Then, And } from '@wdio/cucumber-framework';
const HomePage = require('../pages/HomePage');
const AccountPage = require('../pages/AccountPage');
import { expect } from 'chai';


Given(/^I select location$/, async function (dataTable) {
    const locationData = dataTable.hashes()[0];
    const country = locationData.country;
    const city = locationData.city;
    await HomePage.selectLocation(country, city);
});

When(/^I click continue with the selected location$/, async function () {
    await HomePage.tapContinueButton();
});

When(/^I select "my account" tab$/, async function () {
    await HomePage.openMyAccountTab();
});

When(/^I click signin or create a new account$/, async function () {
    await AccountPage.clickSignInOrCreateAccount();
});

When(/^I enter the email "([^"]*)"$/, async function (email) {
    await AccountPage.enterEmail(email);
});

When(/^I click continue button$/, async function () {
    await AccountPage.clickContinueButton();
});

When(/^I enter the name "([^"]*)"$/, async function (name) {
    await AccountPage.enterName(name);
});

When(/^I enter the password "([^"]*)"$/, async function (password) {
    await AccountPage.enterPassword(password);
});

When(/^I click skip my birthdate$/, async function () {
    await AccountPage.skipBirthdate();
});

When(/^I enter the phone number "([^"]*)"$/, async function (phone) {
    await AccountPage.enterPhoneNumber(phone);
});

When(/^I close the otp popup$/, async function () {
    await AccountPage.closeOtpPopup();
});

Then(/^I should be in profile page$/, async function () {
    const isProfilePage = await AccountPage.isProfilePageLoaded();
    expect(isProfilePage).to.be.true;
});
