// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

declare namespace Cypress {
  interface Chainable<Subject = any> {
    /**
     * Custom command to review the cart and validate item count
     * @example cy.reviewCart(3)
     */
    reviewCart(itemCount: number): Chainable<Subject>;
  }
}

Cypress.Commands.add("reviewCart", (itemCount: number) => {
    // Review the cart and check if the number of items in the cart matches the number of pies added
    cy.get('[class=header-icons] > ul > li:nth-child(3) > a').should('have.attr', 'href').and('include', 'cart.html').then((href) => { // Get the href attribute of the cart link and verify it includes 'cart.html'
        cy.visit(String(href)) // Visit the cart page using the href
    });
    cy.url().should("include", "/cart"); // Verify that the URL includes /cart
    cy.get("[class=cart-item]").should("have.length", itemCount); // Check if the number of items in the cart matches the number of pies added
    cy.get("[class=cart-item]").each(($el) => {
        cy.wrap($el).find("strong").should("exist"); // Pie name
        cy.wrap($el).find("div").contains("$").should("exist"); // Price
    });
});