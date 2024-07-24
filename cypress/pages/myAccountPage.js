const Page = require('./page');

class MyAccountPage extends Page {

    // UI elements
    elements = {
        inputUsername: () => cy.get('#username'),
        inputPassword: () => cy.get('#password'),
        btnSubmit: () => cy.get('.woocommerce-form-login__submit'),
        inputRegisterUsername: () => cy.get('#reg_username'),
        inputRegisterEmail: () => cy.get('#reg_email'),
        inputRegisterPassword: () => cy.get('#reg_password'),
        btnRegister: () => cy.get('button[name="register"]'),
        loginError: () => cy.get('.woocommerce-error'),
        logoutButton: () => cy.get('.woocommerce-MyAccount-navigation-link--customer-logout'),
        contentText: () => cy.get('.woocommerce-MyAccount-content')
    }

    getContentText() {
        return this.elements.contentText()
            .should('be.visible')
            .invoke('text');
    }

    clickLogoutButton() {
        this.elements.logoutButton()
            .click();
    }

    login(username, password) {
        this.elements.inputUsername().type(username);
        this.elements.inputPassword().type(password);
        this.elements.btnSubmit().click();
    }

    register(username, email, password) {
        this.elements.inputRegisterUsername().type(username);
        this.elements.inputRegisterEmail().type(email);
        this.elements.inputRegisterPassword().type(password);
        this.elements.btnRegister().click();
    }

    checkUserIsOnMyAccountLoginPage() {
        this.elements.inputUsername()
            .should('be.visible');
        // Add similar assertions for other elements
    }

    waitForLoginError() {
        this.elements.loginError()
            .should('be.visible');
    }

    getLoginErrorText() {
        return this.elements.loginError()
            .invoke('text');
    }

    waitForLogoutButton() {
        this.elements.logoutButton()
            .should('be.visible');
    }

    open() {
        cy.visit('my-account/');
        this.elements.inputUsername()
            .should('be.visible');
    }
}

module.exports = new MyAccountPage();
