const Page = require("./page");

class homePage extends Page{
    elements = {
        addToCartButtons: () => cy.get('.ajax_add_to_cart'),
        cartHeader: () => cy.get('#site-header-cart'),
        cartHeaderCount: () => cy.get('#site-header-cart .count')
    }

    waitForCartHeaderCount(expectedItemCount) {
        this.cartHeaderCount()
            .invoke('text')
            .should((actualHeaderText) => {
                const expectedText = (expectedItemCount === 1) ? '1 item' : `${expectedItemCount} items`;
                expect(actualHeaderText.trim()).to.eq(expectedText);
            });
    }

    clickAddToCartButton(index) {
        this.elements.addToCartButtons()
            .then((buttons) => {
                if (buttons.length > index) {
                    buttons.eq(index).trigger('click');
                } else {
                    console.log("Index is out of bounds of the buttons array. Please check the index value.");
                }
            });
    }

    clickRandomAddToCartButton() {
        this.elements.addToCartButtons()
            .then((buttons) => {
                const index = Math.floor(Math.random() * buttons.length);
                buttons.eq(index).click();
            });
    }

    clickCartHeader() {
        this.elements.cartHeader()
            .click();
    }

    open() {
        cy.visit('')
            .then(() => {
                super.open('');
            });
    }
}

module.exports = new homePage();
