const Page = require('./page');

class CheckoutPage extends Page {

    elements = {
        contactInformationEmailAddress: () => cy.get('#email'),
        billingAddressFirstName: () => cy.get('#billing-first_name'),
        billingAddressLastName: () => cy.get('#billing-last_name'),
        billingAddressCompany: () => cy.get('#billing-company'),
        billingAddressAddress1: () => cy.get('#billing-address_1'),
        billingAddressAddress2: () => cy.get('#billing-address_2'),
        billingAddressCity: () => cy.get('#billing-city'),
        billingAddressState: () => cy.get('#billing-state'),
        billingAddressPostcode: () => cy.get('#billing-postcode'),
        billingAddressPhone: () => cy.get('#billing-phone'),
        createAccountCheckbox: () => cy.get('#createaccount'),
        createAccountPassword: () => cy.get('#account_password'),
        orderNotesCheckbox: () => cy.get('.wc-block-checkout__add-note .wc-block-components-checkbox__input'),
        shippingAddressFirstName: () => cy.get('#shipping-first_name'),
        shippingAddressLastName: () => cy.get('#shipping-last_name'),
        shippingAddressCompany: () => cy.get('#shipping-company'),
        shippingAddressCountry: () => cy.get('#shipping-country'),
        shippingAddressAddress1: () => cy.get('#shipping-address_1'),
        shippingAddressAddress2: () => cy.get('#shipping-address_2'),
        shippingAddressCity: () => cy.get('#shipping-city'),
        shippingAddressState: () => cy.get('#shipping-state'),
        shippingAddressPostcode: () => cy.get('#shipping-postcode'),
        shippingAddressPhone: () => cy.get('#shipping-phone'),
        useSameAddressCheckbox: () => cy.get('.wc-block-checkout__use-address-for-billing .wc-block-components-checkbox__input'),
        countrySelect: () => cy.get('input#components-form-token-input-0'),
        placeOrderButton: () => cy.get('.wc-block-components-checkout-place-order-button'),
        orderNumber: () => cy.get('.order strong'),
        orderReceivedMessage: () => cy.get('p.woocommerce-notice'),
        orderNotesComments: () => cy.get('.wc-block-components-textarea')
    }

    open() {
        cy.visit('checkout');
    }

    waitForOrderReceivedMessage() {
        this.elements.orderReceivedMessage()
            .should('be.visible');
    }

    getOrderNumber() {
        return this.elements.orderNumber()
            .invoke('text');
    }

    waitForCheckoutPageToLoad() {
        this.elements.placeOrderButton()
            .should('be.visible');
    }

    fillCheckoutForm(virtualProduct, firstName, lastName, email, phone,
                     address1, city, postcode, country, state) {
        if(virtualProduct) {
            this.elements.billingAddressFirstName().type(firstName);
            this.elements.billingAddressLastName().type(lastName);
            this.elements.contactInformationEmailAddress().type(email);
            this.elements.billingAddressPhone().type(phone);
            this.elements.billingAddressAddress1().type(address1);
            this.elements.billingAddressCity().type(city);
            this.elements.countrySelect().type(country); // assuming countrySelect is a text input
            this.elements.billingAddressState().type(state); // assuming billingAddressState is a text input
            this.elements.billingAddressPostcode().type(postcode);
        }
        else {
            this.elements.contactInformationEmailAddress().type(email);
            this.elements.shippingAddressFirstName().type(firstName);
            this.elements.shippingAddressLastName().type(lastName);
            this.elements.shippingAddressAddress1().type(address1);
            this.elements.shippingAddressCity().type(city);
            this.elements.shippingAddressPhone().type(phone);
            this.elements.countrySelect().type(country); // assuming countrySelect is a text input
            this.elements.shippingAddressState().type(state); // assuming shippingAddressState is a text input
            this.elements.shippingAddressPostcode().type(postcode);
            this.elements.useSameAddressCheckbox().check(); // assuming useSameAddressCheckbox is a checkbox
        }

        this.elements.orderNotesCheckbox().check();
        this.elements.orderNotesComments().type('Please deliver before 5pm');
    }

    placeOrder() {
        this.elements.placeOrderButton()
            .should('be.visible')
            .should('be.enabled')
            .click();
    }
}

module.exports = new CheckoutPage();
