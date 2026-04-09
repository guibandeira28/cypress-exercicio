describe('Login Tests', () => {
  const url = 'https://practicetestautomation.com/practice-test-login/';

  beforeEach(() => {
    cy.visit(url);
  });

  it('Login de usuário com sucesso', () => {
    cy.get('#username').type('student');
    cy.get('#password').type('Password123');
    cy.get('#submit').click();

    cy.url().should('include', '/practice-test-login/');
    cy.contains('Logged In Successfully').should('be.visible');

    cy.screenshot('login-success');
  });

  it('Login com usuário inválido', () => {
    cy.get('#username').type('invalidUser');
    cy.get('#password').type('Password123');
    cy.get('#submit').click();

    cy.contains('Your username is invalid!').should('be.visible');

    cy.screenshot('login-invalid-username');
  });

  it('Login com senha inválida', () => {
    cy.get('#username').type('student');
    cy.get('#password').type('wrongPassword');
    cy.get('#submit').click();

    cy.contains('Your password is invalid!').should('be.visible');

    cy.screenshot('login-invalid-password');
  });

  it('Login validando os campos obrigatórios', () => {
    cy.get('#submit').click();

    cy.contains('Both fields are required').should('be.visible');

    cy.screenshot('login-required-fields');
  });
});