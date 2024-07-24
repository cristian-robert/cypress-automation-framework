const faker = require('@faker-js/faker').faker;
const myAccountPage = require('../pages/myAccountPage');

// Start of describing a test suite for "Login to ecommerce application"
describe('Login to ecommerce application', () => {

  // Individual test case description - "should not login with invalid credentials"
  it('should not login with invalid credentials', () => {

    // Use Faker.js to generate a random username and password
    const username = faker.internet.userName();
    const password = faker.internet.password();

    // Open the My Account page
    myAccountPage.open();

    // Attempt to login with the random username and password
    myAccountPage.login(username, password);

    // Wait for the error message to be displayed in the application
    myAccountPage.waitForLoginError();

    // Verify that the error message is as expected by asserting that it contains the specific message
    // If the text is not as expected, it will throw an error and fail the test case
    myAccountPage.getLoginErrorText().should('contain', `Error: The username ${username} is not registered on this site. If you are unsure of your username, try your email address instead.`);
  });
});
