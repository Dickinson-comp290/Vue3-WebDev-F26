describe('FlashWord Tests', () => {
  it('Check initial page state', () => {
    // Open the FlashWord app running on the dev server.
    cy.visit('http://localhost:5173/');

    // Get the header and check its contents.
    cy.get('[data-cy="app-header"]').should('contain', 'FlashWord');

    cy.get('p').should('contain', '0', '3');
    cy.get('#completed').should('not.exist');
  });

  it('Check word cards', () => {
    cy.visit('http://localhost:5173/');

    // Check that each of the word card's is displayed.
    cy.get('[data-cy="hola-card"]').should('be.visible');
    // check that hola-card does not have a style attribute
    cy.get('[data-cy="hola-card"]').should('not.have.class', 'correct');

    // Check that each of the word card's is displayed.
    cy.get('[data-cy="gris-card"]').should('be.visible');
    // check that hola-card does not have a style attribute
    cy.get('[data-cy="gris-card"]').should('not.have.class', 'correct');

    // Check that each of the word card's is displayed.
    cy.get('[data-cy="uno-card"]').should('be.visible');
    // check that hola-card does not have a style attribute
    cy.get('[data-cy="uno-card"]').should('not.have.class', 'correct');

    // Check that the hola-card is displaying the correct word.
    cy.get('[data-cy="hola-card"]')
      .find('[data-cy="word"]')
      .should('be.visible')
      .should('contain', 'hola');
    // Check that the hola-card input field is empty.
    cy.get('[data-cy="hola-card"]')
      .find('[data-cy="translation"]')
      .should('be.visible')
      .should('have.value', '');
    cy.get('[data-cy="gris-card"]')
      .find('[data-cy="word"]')
      .should('be.visible')
      .should('contain', 'gris');
    // Check that the hola-card input field is empty.
    cy.get('[data-cy="gris-card"]')
      .find('[data-cy="translation"]')
      .should('be.visible')
      .should('have.value', '');
    cy.get('[data-cy="uno-card"]')
      .find('[data-cy="word"]')
      .should('be.visible')
      .should('contain', 'uno');
    // Check that the hola-card input field is empty.
    cy.get('[data-cy="uno-card"]')
      .find('[data-cy="translation"]')
      .should('be.visible')
      .should('have.value', '');
  });
  it('Check text field', () => {
    cy.visit('http://localhost:5173/');
    cy.get('.card')
      .first()
      .find('input[type=text]')
      .type('hello')
      .should('have.value', 'hello');
  });

  it('shows the card as correct when the answer is correct', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-cy="hola-card"]')
      .find('[data-cy="translation"]')
      .type('hello{enter}');

    cy.get('[data-cy="hola-card"]')
      .should('have.class', 'correct')
      .find('[data-cy="translation"]')
      .should('not.exist');
    cy.get('[data-cy="hola-card"]')
      .find('.correctAnswer')
      .should('contain', 'hello');
  });

  it('shows the completed message when all words are answered correctly', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-cy="hola-card"]')
      .find('[data-cy="translation"]')
      .type('hello{enter}');
    cy.get('[data-cy="uno-card"]')
      .find('[data-cy="translation"]')
      .type('one{enter}');
    cy.get('[data-cy="gris-card"]')
      .find('[data-cy="translation"]')
      .type('grey{enter}');

    cy.get('#completed')
      .should('be.visible')
      .and('contain', 'Great work, you have completed all the words!');
    cy.get('#correctCount').should('not.exist');
  });

  it('resets the game when the reset button is clicked', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-cy="hola-card"]')
      .find('[data-cy="translation"]')
      .type('hello{enter}');
    cy.get('[data-cy="uno-card"]')
      .find('[data-cy="translation"]')
      .type('one{enter}');
    cy.get('[data-cy="gris-card"]')
      .find('[data-cy="translation"]')
      .type('grey{enter}');

    cy.get('#completed').should('be.visible');
    cy.get('[data-cy="reset-button"]').click();

    cy.get('#completed').should('not.exist');
    cy.get('#correctCount')
      .should('be.visible')
      .and('contain', 'You have answered 0 out of 3');
    cy.get('[data-cy="hola-card"]')
      .should('not.have.class', 'correct')
      .find('[data-cy="translation"]')
      .should('be.visible')
      .and('have.value', '');
    cy.get('[data-cy="uno-card"]')
      .should('not.have.class', 'correct')
      .find('[data-cy="translation"]')
      .should('be.visible')
      .and('have.value', '');
    cy.get('[data-cy="gris-card"]')
      .should('not.have.class', 'correct')
      .find('[data-cy="translation"]')
      .should('be.visible')
      .and('have.value', '');
  });
});
