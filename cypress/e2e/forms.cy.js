///<reference types="cypress"/>

describe('Forms, Buttons and Checkbox', () => {

  it.skip('submit and assert form', () => {

    // load the form
    cy.visit('https://practice-automation.com/form-fields/')
    cy.get('h1').should('contain', 'Form Fields')

    // fill the form
    // cy.get('#name-input').type('Maha')
    cy.get('[data-testid="name-input"]').type('Maha')
    cy.get('input[type="password"]').type('password123')

    cy.contains('Water').click()
    cy.contains('Red').click()
    cy.get('#email').type('maha@example.com')
    cy.get('#message').type('Cypress is awesome.')
    cy.contains('Submit').click()


  })

  it('assert form submission', () => {
    //create variables for form data
    const name = 'meena'
    const email = 'meena@example.com'
    const message = 'This is a test message.'


    // open the form page
    cy.visit('https://practice-automation.com/modals/')
    cy.contains('Form Modal').click()

    // fill the form
    // cy.get('#g1051-name').type(name)
    cy.getByID('g1051-name').type(name)
    cy.getByID('g1051-email').type(email)
    cy.getByID('contact-form-comment-g1051-message').type(message)

    // submit the form
    cy.contains('Submit').click()

    // assert the success message
    cy.contains('Thank you for your response.').should('be.visible')
    // cy.get('.field-value').should('contain', name)
    cy.getByClass('field-value').should('contain', name)
    cy.getByClass('field-value').should('contain', email)
    cy.getByClass('field-value').should('contain', message)
  })
})