describe("Login and password screens", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/");
  });

  it("allows a user to login using the correct demo credentials", () => {
    cy.get('[data-cy="email"]').type("admin@student.test");
    cy.get('[data-cy="password"]').type("password123");

    cy.get('[data-cy="login-submit"]').click();
  });

  it("shows a warning message using the incorrect credentials", () => {
    cy.get('[data-cy="email"]').type("wrong@student.test");
    cy.get('[data-cy="password"]').type("wrongpass");

    cy.get('[data-cy="login-submit"]').click();
    cy.get('[data-cy="auth-message"]').should(
      "contain",
      "Incorrect email or password",
    );
  });

  it("shows and hides the login password when the eye icon is clicked ", () => {
    cy.get('[data-cy="password"]').type("password123");
    cy.get('[data-cy="password"]').should("have.attr", "type", "password");

    cy.get('[data-cy="toggle-password"]').click();
    cy.get('[data-cy="password"]').should("have.attr", "type", "text");
  });

  it("should the forgot password and create password demo flows", () => {
    cy.get('[data-cy="forgot-link"]').click();
    cy.get('[data-cy="forgot-email"]').type("teacher@student.test");

    cy.get('[data-cy="send-reset"]').click();
    cy.get('[data-cy="auth-message"]').should(
      "contain",
      "Password reset instructions sent",
    );

    cy.contains("Back to login").click();

    cy.get('[data-cy="create-link"]').click();
    cy.get('[data-cy="new-password"]').type("newpass123");
    cy.get('[data-cy="toggle-new-password"]').click();

    cy.get('[data-cy="new-password"]').should("have.attr", "type", "password");

    cy.get('[data-cy="toggle-new-password"]').click();
    cy.get('[data-cy="new-password"]').should("have.attr", "type", "text");

    cy.get('[data-cy="create-password"]').click();
    cy.get('data-cy="auth-message"').should("contain", "New password created");
  });
});
