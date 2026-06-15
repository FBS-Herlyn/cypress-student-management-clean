describe("Student record CRUD module", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.login();
  });

  //   create
  it("create a new student record using the create modal", () => {
    cy.get('[data-cy="open-create-student"]').click();

    cy.get('[data-cy="student-name"]').type("Jamie Cruz");
    cy.get('[data-cy="student-course"]').type("Nursing");
    cy.get('[data-cy="student-year"]').select("4th Year");
    cy.get('[data-cy="save-student"]').click();

    cy.contains("Jamie Cruz").should("be.visible");
  });

  //update
  it("updates an existing student record using the update modal", () => {
    cy.createStudent("Jamie Cruz", "Nursing", "4th Year");

    cy.contains('[data-cy="student-card"]', "Jamie Cruz").within(() => {
      cy.get('button[title="Edit"]').click();
    });

    cy.get('[data-cy="student-course"]').clear().type("Medical technology");
    cy.get('[data-cy="save-student"]').click();
  });

  //   archive
  it("archives and restores a student record", () => {
    cy.createStudent("Jamie Cruz", "Nursing", "4th Year");

    cy.contains('[data-cy="student-card"]', "Jamie Cruz").within(() => {
      cy.get('button[title="Archive"]').click();
    });

    cy.contains("Archive Student").should("be.visible");
    cy.get('[data-cy="confirm-action"]').click();

    cy.get('[data-cy="filter-archived"]').click();

    cy.contains('[data-cy="student-card"]', "Jamie Cruz").within(() => {
      cy.get('button[title="Restore"]').click();
    });

    cy.get('[data-cy="filter-active"]').click();
    cy.contains("Jamie Cruz").should("be.visible");
  });

  //   delete
  it("deletes a student record after confirmation", () => {
    cy.createStudent("Jamie Cruz", "Nursing", "4th Year");

    cy.contains('[data-cy="student-card"]', "Jamie Cruz").within(() => {
      cy.get('button[title="Delete"]').click();
    });

    cy.contains("Delete Student").should("be.visible");
    cy.get('[data-cy="confirm-action"]').click();

    cy.contains("Jamie Cruz").should("not.exist");
  });
});
