describe("Test Contact Form", () => {
  beforeEach(() => {
    cy.visit("/contact");
    cy.get('input[name="full_name"]').as("nameInput");
    cy.get('input[name="email"]').as("emailInput");
    cy.get('input[name="phone"]').as("phoneInput");
    cy.get('textarea[name="comment"]').as("commentInput");
    cy.get('input[type="submit"]').as("submitButton");
  });

  it("Should submit the contact form successfully", () => {
    cy.get('@nameInput').type("John Doe");
    cy.get('@emailInput').type("abc@outlook.com");
    cy.get('@phoneInput').type("1234567890");
    cy.get('@commentInput').type("This is a test message.");
    cy.get('@submitButton').click();
  });

});