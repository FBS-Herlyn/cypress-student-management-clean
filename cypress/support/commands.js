Cypress.Commands.add("login", () => {
  cy.visit("/");

  cy.get('[data-cy="email"]').type("admin@student.test");
  cy.get('[data-cy="password"]').type("password123");

  cy.get('[data-cy="login-submit"]').click();
});

Cypress.Commands.add("createStudent", (name, course, year) => {
  cy.get('[data-cy="open-create-student"]').click();

  cy.get('[data-cy="student-name"]').type(name);
  cy.get('[data-cy="student-course"]').type(course);
  cy.get('[data-cy="student-year"]').select(year);
  cy.get('[data-cy="save-student"]').click();
  cy.contains(name).should("be.visible");
});
