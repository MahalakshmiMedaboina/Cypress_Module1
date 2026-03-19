/// <reference types="cypress" />

describe('TC_002 Login', () => {
  it('Should login and logout from application', () => {
    cy.visit('https://demoblaze.com/')

    // Click on the login button to open the login modal
    cy.get('#login2').click()

    // Assert that the login modal is visible
    cy.get('#logInModal').should('be.visible')

    // Fill in the login form
    cy.get('#loginusername').type('test', {force: true})
    cy.get('#loginpassword').type('test', { force: true })

    // click on the login button to submit the form
    cy.get('.btn-primary').contains('Log in').click()

    // Assert that the user is logged in by checking for the presence of the welcome user name message
    cy.get('#nameofuser').should('contain', 'Welcome test')

    // Click on the logout button to log out
    cy.get('#logout2').click()
  })
})