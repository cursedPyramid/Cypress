describe('Shop Page', () => {
    beforeEach(() => {
        cy.visit('/shop') // Visit the shop page before each test
        cy.get("[class=pie-item]").as("pieItems"); // Alias for pie items
    });

    it("renders the cheesecakes section", () => {
        cy.get("h2").contains("Cheesecakes").should("exist"); // Check if the cheesecakes section is rendered
    })

    it("renders all cheesecakes with name and price", () => {
        cy.get("[class='pie-item']").each(($el) => {
            cy.wrap($el).find("h4").should("exist"); // Check if each cheesecake has a name
            cy.wrap($el).find("p").should("exist"); // Check if each cheesecake has a price
        });
    });

});