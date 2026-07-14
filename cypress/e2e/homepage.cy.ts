describe("Bethany's Pie Shop Homepage", () => {

    beforeEach(() => {
        cy.visit('/') // Visit the homepage before each test

        // Define Aliases for elements to make tests more readable. Can only be used in beforeEach because it is reset on every test.
        cy.get("[class=pie-item]").as("pieItems"); // Alias for pie items
        cy.get("[class=carousel]").as("carousel"); // Alias for carousel
    });

    it("renders the home container", () => {
        cy.get('@carousel').should("exist"); // Check if the carousel exists
    })

    it("renders the pies section, and shows pies", () => {
        cy.get("[class=pie-grid]").should("exist"); // Check if the pies section exists
        cy.get('@pieItems').should("have.length.greaterThan", 0); // Check if there are any pies listed
    })

    it("renders the hero carousel with all slides", () => {
        cy.get('@carousel').should("exist"); // Check if the carousel exists
        cy.get("[class=carousel-image]").should("have.length", 3); // Check if there are 3 slides in the carousel
    });

    it("lists all pies of the month with name and price", () => {
        cy.get('@pieItems').each(($el) => {
            cy.wrap($el).find("h4").should("exist"); // Pie name
            cy.wrap($el).find("p").contains("$").should("exist"); // Price
        });
    });

    it("can add a pie of the month to the cart", () => {
        cy.get('@pieItems').first().within(() => { // Select the first pie item
            cy.contains("[data-id]", "+ Add to cart").click(); // Click the add to cart button
        });
    });

    it("should add all pies to cart and review cart", () => {
        cy.get('@pieItems').then(($items) => { // Get all pie items
            const itemCount = $items.length; // Get the number of pie items
            cy.wrap($items).each(($item) => { // Iterate through each pie item
                cy.wrap($item).find("[data-id]").contains("+ Add to cart").click(); // Click the add to cart button
            })

            // Review the cart page
            cy.reviewCart(itemCount); // Custom command to review the cart, passing the number of items added
            })
        });

    it("Clicking on Shop will navigate to /shop page", () => {
        cy.get("[id=hover-menu]").find("a").contains("Cheesecakes").click({force: true}) // Force click because the menu is hidden until hover
        cy.url().should("include", "/shop"); // Verify that the URL includes /shop
    });

});