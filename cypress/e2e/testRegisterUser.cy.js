const faker = require('@faker-js/faker').faker;
const myAccountPage = require('../pages/myAccountPage');

// Use Faker.js to generate a random username, email and password
const username = faker.internet.userName();
const email = faker.internet.email();
const password = faker.internet.password();

// Start of describing a test suite for "Register to ecommerce application"
describe('Register to ecommerce application', () => {

    it('should register a new user', () => {

        // Open the My Account page
        myAccountPage.open();

        // Attempt to register a new user with the random username, email and password
        myAccountPage.register(username, email, password);

        myAccountPage.waitForLogoutButton();

        // Assert that the content text contains the username
        myAccountPage.getContentText().should('contain', `Hello ${username}`);
    });

    it('should logout a user', () => {

        // Click on the logout button
        myAccountPage.clickLogoutButton();

        // Assert that the Login button is visible in the application
        myAccountPage.checkUserIsOnMyAccountLoginPage();
    });
});
