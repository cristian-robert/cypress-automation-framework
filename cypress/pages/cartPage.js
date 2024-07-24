const Page = require('./page');

class CartPage extends Page {

    // UI elements
    elements = {
        cartItems: () => cy.get('.wc-block-cart-items__row'),
        discountCodeApplied: () => cy.get('.wc-block-components-chip__text'),
        addCouponButton: () => cy.get('.wc-block-components-totals-coupon-link'),
        addCouponInput: () => cy.get('#wc-block-components-totals-coupon__input-0'),
        applyCouponButton: () => cy.get('.wc-block-components-totals-coupon__button'),
        proceedToCheckoutButton: () => cy.get('.wc-block-cart__submit-button'),
        freeShippingRadio: () => cy.get('#radio-control-0-free_shipping\\:4'),
        productDescription: () => cy.get('.wc-block-components-product-metadata__description')
    }

    waitForCartItemsCount(count) {
        this.elements.cartItems()
            .should('have.length', count);
    }

    applyCoupon(coupon) {
        this.elements.addCouponButton().click();
        this.elements.addCouponInput().type(coupon);
        this.elements.applyCouponButton().click();
    }

    open() {
        cy.visit('cart');
        this.elements.addCouponButton()
            .should('be.visible');
    }

    clickProceedToCheckoutButton() {
        this.elements.proceedToCheckoutButton()
            .should('be.visible')
            .should('be.enabled')
            .click();
    }

    checkDiscountCodeApplied(coupon) {
        this.elements.discountCodeApplied()
            .should('contain', coupon);
    }

    clickFreeShippingRadio() {
        this.elements.freeShippingRadio().click();
    }

    checkProductDescriptionContainsVirtual(index) {
        this.elements.productDescription()
            .eq(index)
            .invoke('text')
            .then((textDescription) => textDescription.includes('virtual'));
    }
}

module.exports = new CartPage();
