describe("Navigate to Shop Pages", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("[class=shop-dropdown").as("shopButton");
  });

  it("should navigate to Cheesecakes page, and load Cheesecakes", () => {
    cy.get("@shopButton").click();
    cy.get("a").contains("Cheesecakes").click({force: true});
    cy.url().should("include", "/shop");
    cy.get("h2").contains("Cheesecakes").should("be.visible")
  });
});

describe("Navigate to Other Pages", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should navigate to contact page", () => {
    cy.visit("/contact");
    cy.url().should("include", "/contact");
  });

  it("should navigate to cart page", () => {
    cy.visit("/cart");
    cy.url().should("include", "/cart");
  });

});